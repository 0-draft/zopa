// Make one decision with zopa.wasm from the command line.
//
//   node examples/decide/decide.mjs <zopa.wasm> <policy.json> <input.json>
//
// Calls the generic `evaluate(input, ast)` export, the same one
// test/run.mjs drives. The proxy-wasm imports are stubbed because this
// path never reaches them.
//
// Prints the decision and exits 0 for allow, 1 for deny, 2 for an
// evaluation error. An error is a deny: zopa could not decide, which is
// never a grant.

import { readFileSync } from 'node:fs';
import { argv, exit } from 'node:process';

if (argv.length !== 5) {
  console.error('usage: node decide.mjs <zopa.wasm> <policy.json> <input.json>');
  exit(2);
}
const [wasmPath, policyPath, inputPath] = argv.slice(2);

const { instance } = await WebAssembly.instantiate(readFileSync(wasmPath), {
  env: {
    proxy_log: () => 0,
    proxy_get_buffer_bytes: () => 1,
    proxy_get_header_map_pairs: () => 1,
    proxy_get_header_map_value: () => 1,
    proxy_send_local_response: () => 0,
  },
});
const { malloc, free, evaluate, memory } = instance.exports;

// The files are passed through as bytes: zopa parses the JSON itself,
// so a file it cannot parse is reported by zopa, not by this script.
function write(path) {
  const bytes = readFileSync(path);
  const ptr = malloc(bytes.length);
  if (ptr === 0) throw new Error('malloc failed');
  new Uint8Array(memory.buffer, ptr, bytes.length).set(bytes);
  return [ptr, bytes.length];
}

const [ip, il] = write(inputPath);
const [ap, al] = write(policyPath);
let result;
try {
  result = evaluate(ip, il, ap, al);
} finally {
  free(ip);
  free(ap);
}

switch (result) {
  case 1:
    console.log('allow');
    exit(0);
  case 0:
    console.log('deny');
    exit(1);
  default:
    console.log(`error (${result}): treated as deny`);
    exit(2);
}
