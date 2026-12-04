# shellcheck shell=bash
# Sourced, hidden, at the start of demo/demo.tape: builds the release module
# into zig-out/bin/zopa.wasm, which demo/decide.mjs loads. Build output goes
# to a log so a long error cannot scroll the marker out of Wait's view.
demo_log=$(mktemp "${TMPDIR:-/tmp}/zopa-demo.XXXXXX")
zig build --release=small >"$demo_log" 2>&1 || { tail -20 "$demo_log"; return 1; }
export PS1='\[\e[38;2;255;91;20m\]$\[\e[0m\] '
demo_cleanup() { rm -f "$demo_log"; }
