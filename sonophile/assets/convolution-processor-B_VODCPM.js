// Sonophile — uniform partitioned (FFT) stereo convolution AudioWorklet.
// Dual-mono stereo: outL = inL ⊛ irL, outR = inR ⊛ irR, by overlap-save with a
// frequency-domain delay line, a crossfade between responses, pre-delay,
// damping and stereo width. The wet signal is 511 samples late (one block).
//
// process() allocates nothing: every buffer is made in the constructor, or in
// the message handler when a response is longer than MAX_IR_SECONDS. A new
// response is transformed a few partitions per block so that a long one does
// not hold up the audio thread.
//
// Plain JS (no imports) so it can be loaded directly by `addModule(new URL(...))`.

'use strict';

const BLOCK = 512;
const N = BLOCK * 2;
const MAX_IR_SECONDS = 5;
const MAX_PREDELAY_SECONDS = 0.2;
const PARTITIONS_PER_BLOCK = 8;

// ---------------- FFT (radix-2, in place, precomputed twiddles) ---------------
const COS = new Float64Array(N / 2);
const SIN = new Float64Array(N / 2);
for (let i = 0; i < N / 2; i++) {
  COS[i] = Math.cos((-2 * Math.PI * i) / N);
  SIN[i] = Math.sin((-2 * Math.PI * i) / N);
}

function fft(re, im) {
  for (let i = 1, j = 0; i < N; i++) {
    let bit = N >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let t = re[i]; re[i] = re[j]; re[j] = t;
      t = im[i]; im[i] = im[j]; im[j] = t;
    }
  }
  for (let len = 2; len <= N; len <<= 1) {
    const half = len >> 1, step = N / len;
    for (let i = 0; i < N; i += len) {
      for (let k = 0; k < half; k++) {
        const c = COS[k * step], s = SIN[k * step];
        const a = i + k, b = a + half;
        const vr = re[b] * c - im[b] * s;
        const vi = re[b] * s + im[b] * c;
        re[b] = re[a] - vr; im[b] = im[a] - vi;
        re[a] += vr; im[a] += vi;
      }
    }
  }
}

/** Spectra of one stereo response, one N-point transform per partition. */
class Response {
  constructor(partitions) {
    this.partitions = 0;
    this.capacity = partitions;
    // Left in the real part, right in the imaginary part: one complex
    // transform holds both channels (they are separated in `convolve`).
    this.re = new Float32Array(partitions * N);
    this.im = new Float32Array(partitions * N);
  }
}

// ---------------- processor ---------------------------------------------------
class ConvolutionProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    const parts = Math.ceil((sampleRate * MAX_IR_SECONDS) / BLOCK) + 1;
    this.capacity = parts;
    this.active = new Response(parts);
    this.next = new Response(parts);
    this.loading = null; // { left, right, done } while `next` is transformed
    this.queued = null;  // newest response that arrived while busy
    this.fadeLength = Math.round(sampleRate * 0.05); // 50 ms
    this.fadePos = -1;   // samples into the crossfade active → next; −1 = none

    // Spectra of the last `capacity` input blocks, shared by both responses:
    // a new response is applied to sound that is already in the room.
    this.histRe = new Float32Array(parts * N);
    this.histIm = new Float32Array(parts * N);
    this.histPos = 0;

    this.input = [new Float32Array(N), new Float32Array(N)]; // last two blocks
    this.inPos = 0;
    this.re = new Float64Array(N);
    this.im = new Float64Array(N);
    this.out = [new Float32Array(BLOCK), new Float32Array(BLOCK)];
    this.fadeOut = [new Float32Array(BLOCK), new Float32Array(BLOCK)];

    // Targets, and the smoothed values used per sample (10 ms).
    this.target = { dry: 0.5, wet: 0.5, width: 1, damping: 0.5 };
    this.dry = 0.5;
    this.wet = 0.5;
    this.width = 1;
    this.damping = 0.5;
    this.smooth = 1 - Math.exp(-1 / (0.01 * sampleRate));
    this.predelay = 0;
    this.delayL = new Float32Array(Math.ceil(sampleRate * MAX_PREDELAY_SECONDS) + 1);
    this.delayR = new Float32Array(this.delayL.length);
    this.delayPos = 0;
    this.lpL = 0; this.lpR = 0; // one-pole damping state

    this.port.onmessage = (e) => this.onMessage(e.data);
  }

  onMessage(msg) {
    if (msg.type === 'set-ir') {
      this.queued = { left: msg.left, right: msg.right, done: 0 };
      this.reserve(Math.ceil(Math.max(msg.left.length, msg.right.length) / BLOCK));
    } else if (msg.type === 'param') {
      for (const key of ['dry', 'wet', 'width', 'damping']) {
        if (Number.isFinite(msg[key])) this.target[key] = msg[key];
      }
      if (Number.isFinite(msg.predelay)) {
        const d = Math.round((msg.predelay * sampleRate) / 1000);
        this.predelay = Math.max(0, Math.min(this.delayL.length - 1, d));
      }
    }
  }

  /** Make room for responses longer than MAX_IR_SECONDS (none from the core). */
  reserve(parts) {
    if (parts <= this.capacity) return;
    for (const r of [this.active, this.next]) {
      const re = new Float32Array(parts * N), im = new Float32Array(parts * N);
      re.set(r.re); im.set(r.im);
      r.re = re; r.im = im; r.capacity = parts;
    }
    this.histRe = new Float32Array(parts * N);
    this.histIm = new Float32Array(parts * N);
    this.histPos = 0;
    this.capacity = parts;
  }

  process(inputs, outputs) {
    const input = inputs[0];
    const output = outputs[0];
    if (!output || output.length === 0) return true;
    const inL = input && input.length > 0 ? input[0] : null;
    const inR = input && input.length > 1 ? input[1] : inL;
    const outL = output[0];
    const outR = output.length > 1 ? output[1] : null;
    const len = this.delayL.length;

    for (let i = 0; i < outL.length; i++) {
      const xl = inL ? inL[i] : 0, xr = inR ? inR[i] : 0;
      // A single NaN would stay in the filters for ever.
      const dryL = Number.isFinite(xl) ? xl : 0, dryR = Number.isFinite(xr) ? xr : 0;
      this.input[0][BLOCK + this.inPos] = dryL;
      this.input[1][BLOCK + this.inPos] = dryR;
      if (++this.inPos === BLOCK) {
        this.computeBlock();
        this.inPos = 0;
      }

      const s = this.smooth, t = this.target;
      this.dry += s * (t.dry - this.dry);
      this.wet += s * (t.wet - this.wet);
      this.width += s * (t.width - this.width);
      this.damping += s * (t.damping - this.damping);

      // Damping: one-pole low-pass on the wet signal.
      const lp = 1 - this.damping * 0.5;
      this.lpL += lp * (this.out[0][this.inPos] - this.lpL);
      this.lpR += lp * (this.out[1][this.inPos] - this.lpR);

      // Pre-delay (wet only).
      const pos = this.delayPos;
      this.delayL[pos] = this.lpL;
      this.delayR[pos] = this.lpR;
      const from = pos >= this.predelay ? pos - this.predelay : pos - this.predelay + len;
      const wl = this.delayL[from], wr = this.delayR[from];
      this.delayPos = pos + 1 === len ? 0 : pos + 1;

      // Stereo width (mid/side).
      const mid = (wl + wr) * 0.5, side = (wl - wr) * 0.5 * this.width;
      const yl = this.dry * dryL + this.wet * (mid + side);
      const yr = this.dry * dryR + this.wet * (mid - side);
      if (outR) { outL[i] = yl; outR[i] = yr; } else outL[i] = 0.5 * (yl + yr);
    }
    return true;
  }

  /** Transform a few more partitions of a waiting response. */
  loadSome() {
    if (!this.loading) {
      if (!this.queued || this.fadePos >= 0) return;
      this.loading = this.queued;
      this.queued = null;
      this.next.partitions = Math.max(
        1, Math.ceil(Math.max(this.loading.left.length, this.loading.right.length) / BLOCK));
    }
    const { left, right } = this.loading;
    const { re, im, next } = this;
    for (let k = 0; k < PARTITIONS_PER_BLOCK && this.loading.done < next.partitions; k++) {
      const p = this.loading.done++;
      for (let i = 0; i < BLOCK; i++) {
        const at = p * BLOCK + i;
        re[i] = at < left.length ? left[at] : 0;
        im[i] = at < right.length ? right[at] : 0;
        re[BLOCK + i] = 0;
        im[BLOCK + i] = 0;
      }
      fft(re, im);
      next.re.set(re, p * N);
      next.im.set(im, p * N);
    }
    if (this.loading.done === next.partitions) {
      this.loading = null;
      this.fadePos = 0;
    }
  }

  /** Convolve the input history with `r`; the newest BLOCK samples go to `out`. */
  convolve(r, out) {
    const { re, im, histRe, histIm, capacity } = this;
    re.fill(0);
    im.fill(0);
    for (let p = 0; p < r.partitions; p++) {
      const h = ((this.histPos - p + capacity) % capacity) * N;
      const q = p * N;
      for (let i = 0; i < N; i++) {
        const m = (N - i) & (N - 1);
        // Split the packed spectra X = L + iR into L(i) and R(i) ...
        const xa = histRe[h + i], xb = histIm[h + i], xc = histRe[h + m], xd = histIm[h + m];
        const ha = r.re[q + i], hb = r.im[q + i], hc = r.re[q + m], hd = r.im[q + m];
        const xlr = xa + xc, xli = xb - xd, xrr = xb + xd, xri = xc - xa;
        const hlr = ha + hc, hli = hb - hd, hrr = hb + hd, hri = hc - ha;
        const lr = xlr * hlr - xli * hli, li = xlr * hli + xli * hlr;
        const rr = xrr * hrr - xri * hri, ri = xrr * hri + xri * hrr;
        // ... multiply each by its response, and pack again: Y = YL + i YR.
        re[i] += 0.25 * (lr - ri);
        im[i] += 0.25 * (li + rr);
      }
    }
    // Inverse transform: conjugate, forward, conjugate, scale.
    for (let i = 0; i < N; i++) im[i] = -im[i];
    fft(re, im);
    for (let i = 0; i < BLOCK; i++) {
      out[0][i] = re[BLOCK + i] / N;
      out[1][i] = -im[BLOCK + i] / N;
    }
  }

  computeBlock() {
    this.loadSome();

    const [xl, xr] = this.input;
    this.re.set(xl);
    this.im.set(xr);
    fft(this.re, this.im);
    this.histPos = this.histPos + 1 === this.capacity ? 0 : this.histPos + 1;
    this.histRe.set(this.re, this.histPos * N);
    this.histIm.set(this.im, this.histPos * N);
    xl.copyWithin(0, BLOCK);
    xr.copyWithin(0, BLOCK);

    this.convolve(this.active, this.out);
    if (this.fadePos >= 0) {
      this.convolve(this.next, this.fadeOut);
      for (let i = 0; i < BLOCK; i++) {
        const t = Math.min(1, (this.fadePos + i) / this.fadeLength);
        this.out[0][i] += t * (this.fadeOut[0][i] - this.out[0][i]);
        this.out[1][i] += t * (this.fadeOut[1][i] - this.out[1][i]);
      }
      this.fadePos += BLOCK;
      if (this.fadePos >= this.fadeLength) {
        const old = this.active;
        this.active = this.next;
        this.next = old;
        this.fadePos = -1;
      }
    }
  }
}

registerProcessor('sonophile-convolution', ConvolutionProcessor);
