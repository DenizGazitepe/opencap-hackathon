import type { users } from "@opencap/db";

/** A platform user as stored in `@opencap/db` (`users` table): id, name, role, teamId, createdAt. */
export type UserRow = typeof users.$inferSelect;

/**
 * PROVISIONAL: not in the database schema yet. The console needs a way to
 * invite and suspend people; agree on these fields with the backend before
 * wiring the real API.
 */
export const userStatuses = ["active", "invited", "suspended"] as const;
export type UserStatus = (typeof userStatuses)[number];

/**
 * PROVISIONAL: `users.role` is free text in the schema and access rules match
 * it by value (`subject_kind = 'role'`). These are the roles the console offers.
 */
export const userRoles = [
	"bid-manager",
	"portfolio-lead",
	"account-member",
	"employee",
	"admin",
] as const;
export type UserRole = (typeof userRoles)[number];

export const roleLabels: Record<UserRole, string> = {
	"bid-manager": "Bid manager",
	"portfolio-lead": "Portfolio lead",
	"account-member": "Account member",
	employee: "Employee",
	admin: "Platform admin",
};

export type User = Omit<UserRow, "passwordHash"> & {
	/** PROVISIONAL */
	email: string;
	/** PROVISIONAL */
	status: UserStatus;
	/** PROVISIONAL: derived from `sessions.last_active_at` once exposed. */
	lastActiveAt: Date | null;
	/** Whether the user has a password set for console sign-in. */
	hasPassword?: boolean;
};

export type UserInput = {
	name: string;
	email: string;
	/** The stored role (free text in the schema); the form offers `userRoles`. */
	role: string | null;
	teamId: string | null;
	status: UserStatus;
	/** Optional new password when creating or updating a user. */
	password?: string;
};

/** A newly minted agent session and its one-time bearer token. */
export type IssuedAgentSession = {
	token: string;
	sessionId: string;
	userId: string;
	expiresAt: Date | null;
};

export function isUserRole(value: string | null): value is UserRole {
	return userRoles.some((role) => role === value);
}

export function roleLabel(role: string | null) {
	return isUserRole(role) ? roleLabels[role] : (role ?? "No role");
}
