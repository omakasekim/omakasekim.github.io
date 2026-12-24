// Loads medcrypto_wasm_bg.wasm, built from the medcrypto crates. The module imports nothing: it cannot reach the network.
let ex = null;
export default async function init(bytes) {
  if (ex) return;
  if (!bytes) {
    const response = await fetch(new URL("medcrypto_wasm_bg.wasm", import.meta.url));
    if (!response.ok) throw new Error(`the engine could not be loaded (HTTP ${response.status})`);
    bytes = await response.arrayBuffer();
  }
  ex = (await WebAssembly.instantiate(bytes, {})).instance.exports;
}
function put(bytes) {
  const at = ex.mc_alloc(bytes.length);
  new Uint8Array(ex.memory.buffer, at, bytes.length).set(bytes);
  return at;
}
export function run_medcrypto(text, seed) {
  if (seed.length !== 32) throw new Error("the seed must be 32 bytes");
  const input = new TextEncoder().encode(text);
  const a = put(input), b = put(seed);
  const packed = BigInt.asUintN(64, ex.mc_run(a, input.length, b));
  const at = Number(packed >> 32n), length = Number(packed & 0xffffffffn);
  const out = new TextDecoder().decode(new Uint8Array(ex.memory.buffer, at, length));
  new Uint8Array(ex.memory.buffer, b, 32).fill(0);
  ex.mc_free(a, input.length); ex.mc_free(b, 32); ex.mc_free(at, length);
  return out;
}
