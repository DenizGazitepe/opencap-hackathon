import { sql } from "drizzle-orm";
import {
	check,
	index,
	integer,
	primaryKey,
	sqliteTable,
	text,
	uniqueIndex,
} from "drizzle-orm/sqlite-core";
import type * as Schema from "effect/Schema";

export const bundleGroups = ["account", "portfolio"] as const;
export type BundleGroup = (typeof bundleGroups)[number];

export const sensitivities = ["public", "internal", "confidential"] as const;
export type Sensitivity = (typeof sensitivities)[number];

export const subjectKinds = ["user", "team", "role", "everyone"] as const;
export type SubjectKind = (typeof subjectKinds)[number];

export const ruleEffects = ["allow", "deny"] as const;
export type RuleEffect = (typeof ruleEffects)[number];

export const accessActions = ["list_bundles", "search", "open", "follow_link"] as const;
export type AccessAction = (typeof accessActions)[number];

export const accessDecisions = ["allowed", "denied"] as const;
export type AccessDecision = (typeof accessDecisions)[number];

export const stepStatuses = ["running", "done", "skipped", "failed"] as const;
export type StepStatus = (typeof stepStatuses)[number];

export const draftFormats = ["html", "markdown"] as const;
export type DraftFormat = (typeof draftFormats)[number];

export const draftAudiences = ["customer", "internal"] as const;
export type DraftAudience = (typeof draftAudiences)[number];

export const claimKinds = ["fact", "rfp", "recommendation", "assumption", "gap"] as const;
export type ClaimKind = (typeof claimKinds)[number];

/** A traceable statement in a draft and the concepts it rests on. */
export interface DraftClaim {
	readonly id: string;
	readonly requirement: string | null;
	readonly statement: string;
	readonly kind: ClaimKind;
	readonly concepts: ReadonlyArray<string>;
}

/** `agent`: an MCP client acting for a user. `admin`: a signed-in platform admin. */
export const sessionKinds = ["agent", "admin"] as const;
export type SessionKind = (typeof sessionKinds)[number];

const nowMs = sql`(cast(unixepoch('subsec') * 1000 as integer))`;

const timestamp = (name: string) => integer(name, { mode: "timestamp_ms" });

const createdAt = () => timestamp("created_at").notNull().default(nowMs);

/** SQLite allows NULL in a text primary key, and drizzle-kit omits NOT NULL there. */
const idNotNull = (table: string) => check(`${table}_id_check`, sql`id is not null`);

const inList = (column: string, values: ReadonlyArray<string>) =>
	sql.raw(`${column} in (${values.map((value) => `'${value}'`).join(", ")})`);

/**
 * A registered OKF bundle, such as `portfolio/cloud`. The id is the bundle's
 * folder path, so citations can name it directly.
 */
export const bundles = sqliteTable(
	"bundles",
	{
		id: text("id").primaryKey(),
		group: text("group", { enum: bundleGroups }).notNull(),
		title: text("title").notNull(),
		description: text("description").notNull(),
		ownerTeam: text("owner_team"),
		okfVersion: text("okf_version"),
		conceptCount: integer("concept_count").notNull().default(0),
		sizeBytes: integer("size_bytes").notNull().default(0),
		contentHash: text("content_hash"),
		sourceUpdatedAt: timestamp("source_updated_at"),
		registeredAt: timestamp("registered_at").notNull().default(nowMs),
		updatedAt: timestamp("updated_at").notNull().default(nowMs),
	},
	(table) => [
		idNotNull("bundles"),
		index("bundles_group_idx").on(table.group),
		check("bundles_group_check", inList("`group`", bundleGroups)),
	],
);

/**
 * One Markdown concept of a bundle. `index.md` and `log.md` are reserved OKF
 * files and are never stored here. The id is `<bundle id>/<path without .md>`.
 */
export const concepts = sqliteTable(
	"concepts",
	{
		id: text("id").primaryKey(),
		bundleId: text("bundle_id")
			.notNull()
			.references(() => bundles.id, { onDelete: "cascade" }),
		path: text("path").notNull(),
		type: text("type"),
		title: text("title").notNull(),
		description: text("description"),
		sensitivity: text("sensitivity", { enum: sensitivities }).notNull(),
		tags: text("tags", { mode: "json" }).$type<ReadonlyArray<string>>().notNull().default([]),
		frontmatter: text("frontmatter", { mode: "json" })
			.$type<Schema.JsonObject>()
			.notNull()
			.default({}),
		body: text("body").notNull(),
		generatedAt: timestamp("generated_at"),
		staleAfter: timestamp("stale_after"),
		createdAt: createdAt(),
	},
	(table) => [
		idNotNull("concepts"),
		uniqueIndex("concepts_bundle_path_idx").on(table.bundleId, table.path),
		index("concepts_bundle_sensitivity_idx").on(table.bundleId, table.sensitivity),
		check("concepts_sensitivity_check", inList("sensitivity", sensitivities)),
	],
);

/**
 * A relative Markdown link between two concepts of the same bundle, one row
 * per source and target: when a concept links the same target twice, the
 * first label is kept. `toConceptId` is null when the target does not
 * resolve to a concept.
 */
export const conceptLinks = sqliteTable(
	"concept_links",
	{
		fromConceptId: text("from_concept_id")
			.notNull()
			.references(() => concepts.id, { onDelete: "cascade" }),
		toPath: text("to_path").notNull(),
		toConceptId: text("to_concept_id").references(() => concepts.id, {
			onDelete: "set null",
		}),
		label: text("label"),
	},
	(table) => [
		primaryKey({ columns: [table.fromConceptId, table.toPath] }),
		index("concept_links_to_idx").on(table.toConceptId),
	],
);

/** An old path listed in a concept's `aliases`, resolved within its bundle. */
export const conceptAliases = sqliteTable(
	"concept_aliases",
	{
		bundleId: text("bundle_id")
			.notNull()
			.references(() => bundles.id, { onDelete: "cascade" }),
		alias: text("alias").notNull(),
		conceptId: text("concept_id")
			.notNull()
			.references(() => concepts.id, { onDelete: "cascade" }),
	},
	(table) => [primaryKey({ columns: [table.bundleId, table.alias] })],
);

/** A 3C team, such as the Ferrostahl account team. */
export const teams = sqliteTable(
	"teams",
	{
		id: text("id").primaryKey(),
		name: text("name").notNull(),
		description: text("description"),
		createdAt: createdAt(),
	},
	() => [idNotNull("teams")],
);

/**
 * A person who uses the platform (a persona in the demo). `isAdmin` lets the
 * user manage bundles, teams and users; admins sign in with `email` and the
 * password whose PHC hash is `passwordHash`.
 */
export const users = sqliteTable(
	"users",
	{
		id: text("id").primaryKey(),
		name: text("name").notNull(),
		role: text("role"),
		teamId: text("team_id").references(() => teams.id, { onDelete: "set null" }),
		email: text("email"),
		passwordHash: text("password_hash"),
		isAdmin: integer("is_admin", { mode: "boolean" }).notNull().default(false),
		createdAt: createdAt(),
	},
	(table) => [
		idNotNull("users"),
		index("users_team_idx").on(table.teamId),
		uniqueIndex("users_email_idx").on(table.email),
	],
);

/**
 * The access policy as data. A rule matches a subject (one user, one team,
 * every user whose `users.role` equals `subjectId`, or everyone), bundles by `bundlePattern` (an exact bundle id, a prefix ending
 * in `/*`, or `*`) and one sensitivity level, or every level when null.
 * Enforcement grants access only when an allow rule matches and no deny rule
 * does.
 */
export const accessRules = sqliteTable(
	"access_rules",
	{
		id: integer("id").primaryKey({ autoIncrement: true }),
		subjectKind: text("subject_kind", { enum: subjectKinds }).notNull(),
		subjectId: text("subject_id"),
		bundlePattern: text("bundle_pattern").notNull().default("*"),
		sensitivity: text("sensitivity", { enum: sensitivities }),
		effect: text("effect", { enum: ruleEffects }).notNull(),
		reason: text("reason").notNull(),
		createdAt: createdAt(),
	},
	(table) => [
		index("access_rules_subject_idx").on(table.subjectKind, table.subjectId),
		check("access_rules_subject_kind_check", inList("subject_kind", subjectKinds)),
		check(
			"access_rules_subject_id_check",
			sql`(subject_kind = 'everyone') = (subject_id is null)`,
		),
		check(
			"access_rules_sensitivity_check",
			sql`sensitivity is null or ${inList("sensitivity", sensitivities)}`,
		),
		check("access_rules_effect_check", inList("effect", ruleEffects)),
	],
);

/**
 * A signed-in session of one user: an agent session for MCP clients or an
 * admin session. The client holds a random bearer token; only its SHA-256 hex
 * digest is stored, so a database leak reveals no usable tokens. A session
 * authenticates until `expiresAt` unless `revokedAt` is set.
 */
export const sessions = sqliteTable(
	"sessions",
	{
		id: text("id").primaryKey(),
		userId: text("user_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		kind: text("kind", { enum: sessionKinds }).notNull().default("agent"),
		tokenHash: text("token_hash").notNull(),
		expiresAt: timestamp("expires_at").notNull(),
		revokedAt: timestamp("revoked_at"),
		createdAt: createdAt(),
		lastActiveAt: timestamp("last_active_at").notNull().default(nowMs),
	},
	(table) => [
		idNotNull("sessions"),
		index("sessions_user_idx").on(table.userId),
		uniqueIndex("sessions_token_hash_idx").on(table.tokenHash),
		check("sessions_kind_check", inList("kind", sessionKinds)),
	],
);

/**
 * A short-lived, read-only token the inline workspace view uses to read its
 * agent session's workspace over HTTP, for hosts that do not relay the view's
 * tool calls. Like session tokens, only the SHA-256 hex digest is stored.
 */
export const viewTokens = sqliteTable(
	"view_tokens",
	{
		tokenHash: text("token_hash").primaryKey(),
		sessionId: text("session_id")
			.notNull()
			.references(() => sessions.id, { onDelete: "cascade" }),
		expiresAt: timestamp("expires_at").notNull(),
		createdAt: createdAt(),
	},
	(table) => [index("view_tokens_session_idx").on(table.sessionId)],
);

/** The bundles a session has selected. Agent tools only read these. */
export const sessionBundles = sqliteTable(
	"session_bundles",
	{
		sessionId: text("session_id")
			.notNull()
			.references(() => sessions.id, { onDelete: "cascade" }),
		bundleId: text("bundle_id")
			.notNull()
			.references(() => bundles.id, { onDelete: "cascade" }),
		selectedAt: timestamp("selected_at").notNull().default(nowMs),
	},
	(table) => [primaryKey({ columns: [table.sessionId, table.bundleId] })],
);

/**
 * A step the agent reports while it works on a task, such as "Evidenz sammeln".
 * The inline view polls these to show the user what the agent is doing.
 */
export const sessionSteps = sqliteTable(
	"session_steps",
	{
		sessionId: text("session_id")
			.notNull()
			.references(() => sessions.id, { onDelete: "cascade" }),
		stepId: text("step_id").notNull(),
		label: text("label").notNull(),
		status: text("status", { enum: stepStatuses }).notNull(),
		detail: text("detail"),
		createdAt: createdAt(),
		updatedAt: timestamp("updated_at").notNull().default(nowMs),
	},
	(table) => [
		primaryKey({ columns: [table.sessionId, table.stepId] }),
		check("session_steps_status_check", inList("status", stepStatuses)),
	],
);

/**
 * A draft the agent saved for a session (bid presentation, bid note, source
 * map), with the claims it makes and the concepts each claim cites.
 */
export const sessionDrafts = sqliteTable(
	"session_drafts",
	{
		sessionId: text("session_id")
			.notNull()
			.references(() => sessions.id, { onDelete: "cascade" }),
		name: text("name").notNull(),
		title: text("title").notNull(),
		format: text("format", { enum: draftFormats }).notNull(),
		audience: text("audience", { enum: draftAudiences }).notNull(),
		content: text("content").notNull(),
		claims: text("claims", { mode: "json" })
			.$type<ReadonlyArray<DraftClaim>>()
			.notNull()
			.default([]),
		createdAt: createdAt(),
		updatedAt: timestamp("updated_at").notNull().default(nowMs),
	},
	(table) => [
		primaryKey({ columns: [table.sessionId, table.name] }),
		check("session_drafts_format_check", inList("format", draftFormats)),
		check("session_drafts_audience_check", inList("audience", draftAudiences)),
	],
);

/**
 * One access decision per tool call and concept, for the audit trail. Session,
 * user, bundle and concept ids are plain text without foreign keys, so the log
 * survives deleting a session or user and re-registering or removing a bundle.
 */
export const accessLog = sqliteTable(
	"access_log",
	{
		id: integer("id").primaryKey({ autoIncrement: true }),
		sessionId: text("session_id").notNull(),
		userId: text("user_id").notNull(),
		action: text("action", { enum: accessActions }).notNull(),
		bundleId: text("bundle_id"),
		conceptId: text("concept_id"),
		query: text("query"),
		decision: text("decision", { enum: accessDecisions }).notNull(),
		ruleId: integer("rule_id").references(() => accessRules.id, { onDelete: "set null" }),
		reason: text("reason").notNull(),
		createdAt: createdAt(),
	},
	(table) => [
		index("access_log_session_idx").on(table.sessionId, table.createdAt),
		check("access_log_action_check", inList("action", accessActions)),
		check("access_log_decision_check", inList("decision", accessDecisions)),
	],
);
