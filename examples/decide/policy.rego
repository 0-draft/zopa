package authz

default allow = false

allow if {
	startswith(input.path, "/api/")
	input.user.role != "suspended"
	every required in input.required_perms {
		some granted in input.user.perms
		granted == required
	}
}
