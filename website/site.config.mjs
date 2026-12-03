// Project-specific settings for the docs site. The rest of website/ is the shared
// template from dyokto/.github docs-site/; see site.config.example.mjs there.
export default {
  owner: 'dyokto',
  name: 'zopa',
  license: 'Apache-2.0',
  description:
    'An authorization engine in one wasm module: it evaluates a Rego-shaped policy AST against a JSON input, as a proxy-wasm filter or from any wasm host.',
  tagline: ['One wasm module.', 'Every policy, at the proxy.'],
  pitch:
    'Hosts hand zopa a request input and a policy AST, both as JSON, and get back allow, deny or error. It runs as a proxy-wasm 0.2.1 filter in Envoy, or as a plain WebAssembly module for any host that calls evaluate(input, ast). It runs a compiled subset of Rego, not Rego source, and an error is always a deny.',
  facts: ['Zig', 'one wasm module', 'proxy-wasm 0.2.1', 'Apache-2.0'],
  status: {
    label: 'Alpha (v0.8.0).',
    text: 'The AST covers 39 of the 54 Rego constructs probed by zig build test-coverage. Export names, AST schema and callback semantics will change before 1.0.',
  },
  primaryDoc: { slug: 'ast', label: 'Policy AST' },
  verify:
    'Each release has the wasm module and its CycloneDX SBOM signed keylessly with cosign, and SLSA v1.0 build provenance.',
  failClosed:
    'No policy, a policy that will not parse, input that will not parse, a host call that errors, or a request body over the 64 KiB buffer cap: each is a deny. The decision exports return -1 for an error, never 1.',
  pages: [
    { src: 'docs/quickstart.md', slug: 'quickstart' },
    { src: 'README.md', slug: 'overview', title: 'Overview' },
    { src: 'docs/proxy-wasm.md', slug: 'proxy-wasm', title: 'proxy-wasm integration', group: 'Guides' },
    { src: 'examples/envoy/README.md', slug: 'envoy-example', title: 'Envoy example', group: 'Guides' },
    { src: 'docs/authzen.md', slug: 'authzen', title: 'AuthZEN', group: 'Guides' },
    { src: 'docs/ast.md', slug: 'ast', title: 'Policy AST', group: 'Reference' },
    { src: 'docs/architecture.md', slug: 'architecture', group: 'Reference' },
    { src: 'bench/README.md', slug: 'benchmarks', title: 'Benchmarks', group: 'Reference' },
    { src: 'test/conformance/README.md', slug: 'conformance', title: 'OPA conformance', group: 'Reference' },
    { src: 'ROADMAP.md', slug: 'roadmap', title: 'Roadmap', group: 'Project' },
    { src: 'CHANGELOG.md', slug: 'changelog', group: 'Project' },
    { src: 'SECURITY.md', slug: 'security', title: 'Security policy', group: 'Project' },
    { src: 'CONTRIBUTING.md', slug: 'contributing', title: 'Contributing', group: 'Project' },
  ],
  quickstart: {
    setup: 'zig build --release=small',
    replace: [[/\bv\d+\.\d+\.\d+\S*/g, 'VERSION']],
  },
};
