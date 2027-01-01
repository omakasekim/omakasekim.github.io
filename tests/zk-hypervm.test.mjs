// Runs the zk-HyperVM sandbox of products/index.html against the real engine.
// No packages needed: node --test tests/zk-hypervm.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const page = read('products/index.html').toString();
const workerSource = read('workbench/worker.js').toString();
const wasm = read('workbench/zkhypervm.wasm');

// workbench/worker.js itself, with the few browser objects that it uses.
class Worker {
  constructor() {
    const self = {
      location: { href: 'https://example.test/workbench/worker.js' },
      postMessage: (data) => queueMicrotask(() => this.onmessage?.({ data: structuredClone(data) }))
    };
    const fetch = async () => ({ ok: true, arrayBuffer: async () => wasm });
    vm.runInNewContext(workerSource, {
      self, fetch, crypto: webcrypto, URL, WebAssembly, TextEncoder, TextDecoder, Blob, Uint8Array
    });
    this.self = self;
  }
  postMessage(data) { this.self.onmessage({ data: structuredClone(data) }); }
}

// The sandbox code of the page, with a stand-in for its few elements.
function sandbox() {
  const from = page.indexOf('const zkPresets = {');
  const to = page.indexOf('// 6. MedCrypto', from);
  assert.ok(from > 0 && to > from, 'the zk-HyperVM part of the page was not found');
  const elements = { 'zk-output': { textContent: '' }, 'zk-input': { value: '' }, 'zk-iterations': { value: '4' } };
  const document = { getElementById: (id) => elements[id], querySelectorAll: () => [] };
  const context = vm.createContext({ document, performance, Worker, TextEncoder, Uint8Array, structuredClone });
  vm.runInContext(page.slice(from, to), context);
  const evaluate = (code) => vm.runInContext(code, context);
  return {
    evaluate,
    call: (message) => { context.message = message; return evaluate('callZkWorker(message)'); },
    async run(mode, source, iterations) {
      elements['zk-input'].value = source;
      elements['zk-iterations'].value = String(iterations);
      evaluate(`setZkMode('${mode}')`);
      await evaluate('runZkSandbox()');
      return elements['zk-output'].textContent;
    }
  };
}

const box = sandbox();
const presets = box.evaluate('zkPresets');
const line = (...lines) => lines.join('\n') + '\n';
const wrap = line('movimm r1, 250', 'movimm r2, 100', 'sub r5, r2, r1');
const roundTrip = (value) => line(`movimm r1, ${value}`, 'store r1, [r7+0]', 'load r2, [r7+0]', 'movimm r3, 1', 'add r4, r2, r3');
const programs = {
  'memory sample': presets.memory.code,
  'exits sample': presets.exits.code,
  'virtio sample': presets.virtio.code,
  'sub that wraps': wrap
};
for (const value of ['0', '9007199254740991', '9007199254740993', '0x8000000000000000', '18446744073709551615']) {
  programs[`stored ${value}`] = roundTrip(value);
}

for (const [name, source] of Object.entries(programs)) {
  for (const iterations of [1, 4]) {
    test(`${name}, ${iterations} iteration(s): proved, replayed, and refused once changed`, async () => {
      assert.match(await box.run('prove', source, iterations), /^VERIFIED by the decider/);
      const replay = await box.run('trace_attest', source, iterations);
      assert.match(replay, /Genuine Trace Replay {2}: VALID/);
      assert.match(replay, /Live 1-Bit Tamper Test: REJECTED as expected/);
    });
  }
}

test('known step counts', async () => {
  const counts = async (source, iterations) =>
    [...(await box.call({ kind: 'prove', source, iterations })).ok.circuit_fold_counts].join();
  assert.equal(await counts(presets.memory.code, 4), '16,8,8,8,8,1,4');
  assert.equal(await counts(presets.exits.code, 4), '8,8,8,8,8,1,0');
  assert.equal(await counts(presets.memory.code.replace(/sub .*\n/, ''), 1), '3,2,2,2,2,1,1');
});

test('a wrapped result is shown exactly', async () => {
  const { ok } = await box.call({ kind: 'prove', source: wrap, iterations: 1 });
  assert.equal(BigInt(ok.registers[5]), 18446744073709551466n);
});

test('the bit flip is exact above 2^31 and the ledger refuses it', async () => {
  const { ok: trace } = await box.call({ kind: 'prove_trace', source: roundTrip('0x10000000000'), iterations: 1 });
  assert.equal(typeof trace, 'string');
  const { trace: changed } = box.evaluate('flipTraceBit')(trace);
  assert.ok(trace.includes('"val":1099511627776') && changed.includes('"val":1099511627777'));
  assert.match((await box.call({ kind: 'verify_trace', trace: changed })).error, /^LogUp bus verification failed/);
});

test('the tamper test is not fooled by other errors', () => {
  const verdict = box.evaluate('tamperVerdict');
  const change = { what: 'a value', refusedBy: /^LogUp bus verification failed/ };
  assert.match(verdict(change, { error: 'invalid trace JSON: expected value' }), /^INCONCLUSIVE/);
  assert.match(verdict(change, { ok: { valid: true } }), /^FAILED/);
  assert.match(verdict(null, null), /^NOT RUN/);
});

test('a bad program gives an error, not a proof', async () => {
  assert.match(await box.run('trace_attest', 'movimm r1, -1\n', 1), /^Rejected: line 1/);
  assert.match(await box.run('prove', 'jump r1\n', 1), /^Rejected: /);
});

test('the built-in self-checks pass', async () => {
  const { ok } = await box.call({ kind: 'audit' });
  assert.ok(ok.all_passed);
  assert.equal(ok.passed_count, ok.total_count);
});

test('code inspection samples', async () => {
  assert.match(await box.run('inspect', presets.inspect_x86.code, 1), /basic block/);
  assert.match(await box.run('inspect', presets.inspect_evm.code, 1), /basic block/);
});
