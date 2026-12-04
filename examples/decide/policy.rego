package authz

default allow = false

allow if {
	startswith(input.path, "/api/")
	input.user.role != "suspended"
	count(input.required_perms) > 0
	every required in input.required_perms {
		some granted in input.user.perms
		granted == required
	}
}
