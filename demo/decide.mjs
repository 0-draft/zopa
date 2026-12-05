// The README demo's host: the README's decide.mjs, reading the policy from
// demo/policy.json and the input from the command line, byte for byte, so a
// document that does not parse reaches zopa as it is. The policy keeps its
// Rego package, so the decision is evaluate_addressed(input, ast, "authz",
// "allow") rather than evaluate in the default package. demo/policy.json is
// demo/policy.rego converted with
//   opa parse demo/policy.rego --format json | python3 tools/rego2ast.py
//
//   node demo/decide.mjs '<input json>'
//   ZOPA_WASM=path/to.wasm node demo/decide.mjs '<input json>'
import { readFileSync } from 'node:fs';

const { instance } = await WebAssembly.instantiate(
  readFileSync(process.env.ZOPA_WASM ?? new URL('../zig-out/bin/zopa.wasm', import.meta.url)),
  { env: {
      proxy_log: () => 0,
      proxy_get_buffer_bytes: () => 1,
      proxy_get_header_map_pairs: () => 1,
      proxy_get_header_map_value: () => 1,
      proxy_send_local_response: () => 0,
  }},
);
const { malloc, free, evaluate_addressed, memory } = instance.exports;

const enc = new TextEncoder();
function write(bytes) {
  const ptr = malloc(bytes.length);
  if (ptr === 0) throw new Error('zopa: malloc failed');
  new Uint8Array(memory.buffer, ptr, bytes.length).set(bytes);
  return [ptr, bytes.length];
}

const [ip, il] = write(enc.encode(process.argv[2] ?? ''));
const [ap, al] = write(readFileSync(new URL('policy.json', import.meta.url)));
const [pp, pl] = write(enc.encode('authz'));
const [rp, rl] = write(enc.encode('allow'));
const decision = evaluate_addressed(ip, il, ap, al, pp, pl, rp, rl);
for (const ptr of [ip, ap, pp, rp]) free(ptr);

// Fail closed: only 1 is allow. -1 is truthy in JavaScript, so a host that
// wrote `if (decision)` would let errors through.
const allowed = decision === 1;
const label = allowed ? 'allow' : decision === 0 ? 'deny' : decision === -1 ? 'error, so deny' : 'unknown, so deny';
console.log(`${decision} ${label}`);
