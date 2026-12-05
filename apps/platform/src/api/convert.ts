import {
	AccessLogEntry,
	AccessRule,
	Bundle,
	BundleFile,
	BundleFileSummary,
	IssuedSession,
	Team,
	User,
} from "@opencap/api";
import type { IssuedSession as IssuedSessionWithSecret } from "@opencap/auth";
import type { accessLog, accessRules, teams, users } from "@opencap/db";
import type { BundleFileContent, BundleFileEntry, BundleRow } from "@opencap/storage";
import * as DateTime from "effect/DateTime";
import * as Redacted from "effect/Redacted";

/** Database rows and service results as the API and MCP tools return them. */

export const toTeam = (row: typeof teams.$inferSelect) =>
	new Team({ id: row.id, name: row.name, description: row.description });

export const toUser = (row: typeof users.$inferSelect) =>
	new User({
		id: row.id,
		name: row.name,
		role: row.role,
		teamId: row.teamId,
		email: row.email,
		isAdmin: row.isAdmin,
		hasPassword: row.passwordHash !== null,
	});

export const toBundle = (row: BundleRow) =>
	new Bundle({
		id: row.id,
		group: row.group,
		title: row.title,
		description: row.description,
		ownerTeam: row.ownerTeam,
		okfVersion: row.okfVersion,
		conceptCount: row.conceptCount,
		sizeBytes: row.sizeBytes,
		registeredAt: DateTime.fromDateUnsafe(row.registeredAt),
		updatedAt: DateTime.fromDateUnsafe(row.updatedAt),
	});

export const toBundleFileSummary = (entry: BundleFileEntry) =>
	new BundleFileSummary({
		path: entry.path,
		sizeBytes: entry.sizeBytes,
		etag: entry.etag,
		updatedAt: entry.updatedAt,
	});

export const toBundleFile = (file: BundleFileContent) =>
	new BundleFile({
		path: file.path,
		content: file.content,
		sizeBytes: file.sizeBytes,
		etag: file.etag,
		updatedAt: file.updatedAt,
	});

export const toIssued = (issued: IssuedSessionWithSecret) =>
	new IssuedSession({ token: Redacted.value(issued.token), session: issued.session });

export const toAccessRule = (row: typeof accessRules.$inferSelect) =>
	new AccessRule({
		id: row.id,
		subjectKind: row.subjectKind,
		subjectId: row.subjectId,
		bundlePattern: row.bundlePattern,
		sensitivity: row.sensitivity,
		effect: row.effect,
		permission: row.permission,
		reason: row.reason,
		createdAt: DateTime.fromDateUnsafe(row.createdAt),
	});

export const toAccessLogEntry = (row: typeof accessLog.$inferSelect) =>
	new AccessLogEntry({
		id: row.id,
		sessionId: row.sessionId,
		userId: row.userId,
		action: row.action,
		bundleId: row.bundleId,
		conceptId: row.conceptId,
		decision: row.decision,
		ruleId: row.ruleId,
		reason: row.reason,
		createdAt: DateTime.fromDateUnsafe(row.createdAt),
	});
