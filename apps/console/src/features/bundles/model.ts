import type { accessActions, bundles, BundleGroup } from "@opencap/db";

/**
 * A registered OKF bundle as stored in `@opencap/db` (`bundles` table): id
 * (the bundle path, e.g. `portfolio/cloud`), group, title, description,
 * ownerTeam, okfVersion, conceptCount, sizeBytes, contentHash,
 * sourceUpdatedAt, registeredAt, updatedAt.
 */
export type BundleRow = typeof bundles.$inferSelect;
export type { BundleGroup };

/** The MCP tool actions the platform logs per access decision (`accessActions` in the schema). */
export type McpAction = (typeof accessActions)[number];

/** PROVISIONAL: sync and availability are not modelled in the database yet. */
export const bundleStatuses = ["connected", "syncing", "stale", "error", "disabled"] as const;
export type BundleStatus = (typeof bundleStatuses)[number];

/** PROVISIONAL: where a bundle is read from during registration. */
export type BundleSource = {
	kind: "git";
	repository: string;
	path: string;
	ref: string;
};

/**
 * PROVISIONAL: MCP exposure. The platform serves one MCP endpoint (`/mcp` on
 * the Platform Worker, branch `feat/hello-world-mcp-server`); bundles are
 * scoped per session, not served from separate endpoints.
 */
export type BundleMcp = {
	enabled: boolean;
	tools: ReadonlyArray<McpAction>;
};

export type Bundle = BundleRow & {
	/** PROVISIONAL */
	status: BundleStatus;
	/** PROVISIONAL */
	lastSyncedAt: Date | null;
	/** PROVISIONAL */
	domains: ReadonlyArray<string>;
	/** PROVISIONAL */
	tags: ReadonlyArray<string>;
	/** PROVISIONAL */
	source: BundleSource;
	/** PROVISIONAL */
	mcp: BundleMcp;
	/** PROVISIONAL: last sync error, if any. */
	lastError: string | null;
};

export type BundleInput = {
	id: string;
	group: BundleGroup;
	title: string;
	description: string;
	ownerTeam: string | null;
	domains: ReadonlyArray<string>;
	source: BundleSource;
	mcpEnabled: boolean;
};

export type BundleFileSummary = {
	path: string;
	sizeBytes: number;
	etag: string;
	updatedAt: Date;
};

export type BundleFile = BundleFileSummary & {
	content: string;
};
