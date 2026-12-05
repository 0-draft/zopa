# The README demo. Render with demo/render.sh (vhs v0.12.1); the theme and
# shared settings come from demo/style/. Set lines go first: vhs ignores a
# Set that comes after any other command.
Require zig
Require node

# Build out of sight. The marker is split with quotes so it only appears in
# the command's output, never in the typed line, or Wait would match the
# moment it was typed. A failed setup never prints it, so the render fails.
Hide
Type `source demo/setup.sh && echo "SETUP""_OK"`
Enter
Wait+Screen@300s /SETUP_OK/
Type "clear"
Enter
Sleep 300ms
Show

# The release build: one module for every policy.
Type "wc -c zig-out/bin/zopa.wasm"
Sleep 600ms
Enter
Wait
Sleep 1500ms

Type "cat demo/policy.rego"
Sleep 600ms
Enter
Wait
Sleep 2500ms

# demo/decide.mjs is the README's Node host: 1 allow, 0 deny, -1 error.
Type `node demo/decide.mjs '{"method":"DELETE","user":{"role":"admin"}}'`
Sleep 600ms
Enter
Wait
Sleep 1500ms
Type `node demo/decide.mjs '{"method":"DELETE","user":{"role":"guest"}}'`
Sleep 600ms
Enter
Wait
Sleep 1500ms

# Input that does not parse is an error, and an error never grants.
Type `node demo/decide.mjs '{"method":"DELETE","user":'`
Sleep 600ms
Enter
Wait
Sleep 3500ms

Hide
Type "demo_cleanup"
Enter
