/**
 * Mock data for the console while the platform has no management API.
 * Isolated here and only reachable through `createMockApi`; delete this folder
 * once `src/shared/api/index.ts` points at the real HTTP adapter.
 *
 * Bundle ids, concept counts, sizes and OKF versions mirror the nine bundles
 * in `vendor/proposal-intelligence/bundles` (measured 2026-12-05). People,
 * teams, statuses and access rules are fictional placeholders.
 */
import type { AccessRule } from "@/features/access/model";
import type { Bundle, McpAction } from "@/features/bundles/model";
import type { Team } from "@/features/teams/model";
import type { User } from "@/features/users/model";

const day = 24 * 60 * 60 * 1000;
const at = (iso: string) => new Date(iso);
const ago = (now: number, ms: number) => new Date(now - ms);

const allTools: ReadonlyArray<McpAction> = ["list_bundles", "search", "open", "follow_link"];
const upstream = "github.com/cgkblan/proposal-intelligence";
const sourceUpdatedAt = at("2026-12-02T15:08:14Z");

const team = (id: string, name: string, description: string): Team => ({
	id,
	name,
	description,
	createdAt: at("2026-11-17T09:00:00Z"),
});

export function seedTeams(): Array<Team> {
	return [
		team("team-ferrostahl", "Ferrostahl account", "Account team for Ferrostahl."),
		team("team-alutech", "AluTech account", "Account team for AluTech."),
		team("team-sap", "SAP portfolio", "S/4HANA, RISE, clean core and SAP data services."),
		team(
			"team-cloud",
			"Cloud portfolio",
			"Cloud, sovereign infrastructure, migration and FinOps.",
		),
		team("team-ai", "AI portfolio", "Agent platforms, grounded assistants and AI governance."),
		team(
			"team-operations",
			"Operations portfolio",
			"Application, cloud and security operations.",
		),
		team("team-commercial", "Commercial models", "Price and contract models."),
		team("team-robotics", "Robotics portfolio", "Robot fleets, physical AI and simulation."),
		team("team-web", "Web portfolio", "Composable commerce and content supply chain."),
	];
}

export function seedBundles(now: number): Array<Bundle> {
	const bundle = (
		row: Pick<
			Bundle,
			"id" | "group" | "title" | "description" | "ownerTeam" | "conceptCount" | "sizeBytes"
		> &
			Partial<Pick<Bundle, "status" | "lastSyncedAt" | "lastError" | "domains" | "tags">>,
	): Bundle => ({
		okfVersion: "0.2",
		contentHash: null,
		sourceUpdatedAt,
		registeredAt: at("2026-12-03T10:00:00Z"),
		updatedAt: ago(now, 2 * 60 * 60 * 1000),
		status: "connected",
		lastSyncedAt: ago(now, 42 * 60 * 1000),
		lastError: null,
		domains: [],
		tags: [],
		source: { kind: "git", repository: upstream, path: `bundles/${row.id}`, ref: "main" },
		mcp: { enabled: true, tools: allTools },
		...row,
	});
	return [
		bundle({
			id: "account/ferrostahl",
			group: "account",
			title: "Ferrostahl",
			description:
				"Family-owned steel and metals group: profile, IT landscape, stakeholders, projects, risks, decisions and commercial context.",
			ownerTeam: "team-ferrostahl",
			conceptCount: 300,
			sizeBytes: 727_480,
			domains: ["Account", "Manufacturing"],
			tags: ["sap", "migration", "tisax"],
		}),
		bundle({
			id: "account/alutech",
			group: "account",
			title: "AluTech",
			description: "Global aluminium producer, organised like the Ferrostahl account bundle.",
			ownerTeam: "team-alutech",
			conceptCount: 78,
			sizeBytes: 102_451,
			domains: ["Account", "Manufacturing"],
			tags: ["carbon", "mes"],
		}),
		bundle({
			id: "portfolio/sap",
			group: "portfolio",
			title: "SAP",
			description:
				"S/4HANA and RISE transformation, clean core, SAP data, autonomous SAP processes.",
			ownerTeam: "team-sap",
			conceptCount: 22,
			sizeBytes: 50_249,
			domains: ["SAP", "ERP"],
			tags: ["s4hana", "rise", "clean-core"],
		}),
		bundle({
			id: "portfolio/cloud",
			group: "portfolio",
			title: "Cloud",
			description: "Cloud, sovereign and private infrastructure, migration, FinOps, carbon.",
			ownerTeam: "team-cloud",
			conceptCount: 33,
			sizeBytes: 78_759,
			domains: ["Cloud", "Infrastructure"],
			tags: ["finops", "sovereign"],
		}),
		bundle({
			id: "portfolio/ai",
			group: "portfolio",
			title: "AI",
			description:
				"Agent platforms, grounded assistants, AI-ready data, domain models, AI governance.",
			ownerTeam: "team-ai",
			conceptCount: 35,
			sizeBytes: 78_014,
			domains: ["AI"],
			tags: ["agents", "governance"],
		}),
		bundle({
			id: "portfolio/operations",
			group: "portfolio",
			title: "Operations",
			description:
				"Application, cloud, security, AI and OT/robot operations under service levels.",
			ownerTeam: "team-operations",
			conceptCount: 37,
			sizeBytes: 77_498,
			domains: ["Operations"],
			tags: ["sla", "24x7"],
			status: "syncing",
		}),
		bundle({
			id: "portfolio/commercial-models",
			group: "portfolio",
			title: "Commercial models",
			description:
				"Price and contract models: fixed price, capacity pools, pay per use, outcome-based, self-funding.",
			ownerTeam: "team-commercial",
			conceptCount: 34,
			sizeBytes: 73_189,
			domains: ["Commercial"],
			tags: ["pricing", "contracts"],
		}),
		bundle({
			id: "portfolio/robotics",
			group: "portfolio",
			title: "Robotics",
			description: "Robot fleets, humanoids, physical AI, safety validation, simulation.",
			ownerTeam: "team-robotics",
			conceptCount: 22,
			sizeBytes: 51_588,
			domains: ["Robotics"],
			tags: ["physical-ai"],
			status: "stale",
			lastSyncedAt: ago(now, 9 * day),
		}),
		bundle({
			id: "portfolio/web",
			group: "portfolio",
			title: "Web",
			description:
				"Composable commerce, content supply chain, accessibility, agentic commerce, AI search visibility.",
			ownerTeam: "team-web",
			conceptCount: 31,
			sizeBytes: 64_964,
			domains: ["Web", "Commerce"],
			tags: ["commerce", "accessibility"],
			status: "error",
			lastSyncedAt: ago(now, 3 * day),
			lastError: "Re-index stopped: 2 concepts have no sensitivity value.",
		}),
	];
}

export function seedUsers(now: number): Array<User> {
	const user = (
		id: string,
		name: string,
		role: string,
		teamId: string | null,
		status: User["status"],
		lastActiveMs: number | null,
	): User => ({
		id,
		name,
		role,
		teamId,
		status,
		email: `${name.toLowerCase().replace(/\s+/g, ".")}@cumulus.example`,
		isAdmin: role === "admin",
		createdAt: at("2026-11-20T08:00:00Z"),
		lastActiveAt: lastActiveMs === null ? null : ago(now, lastActiveMs),
	});
	return [
		user("u-ines", "Ines Kowalczyk", "admin", null, "active", 4 * 60 * 1000),
		user(
			"u-mats",
			"Mats Halvorsen",
			"bid-manager",
			"team-ferrostahl",
			"active",
			35 * 60 * 1000,
		),
		user(
			"u-leonie",
			"Leonie Brandt",
			"bid-manager",
			"team-alutech",
			"active",
			3 * 60 * 60 * 1000,
		),
		user(
			"u-rafael",
			"Rafael Ortega",
			"portfolio-lead",
			"team-sap",
			"active",
			26 * 60 * 60 * 1000,
		),
		user("u-amira", "Amira Haddad", "account-member", "team-alutech", "active", 2 * day),
		user("u-yuki", "Yuki Tanaka", "account-member", "team-ferrostahl", "invited", null),
		user("u-nora", "Nora Feld", "employee", null, "invited", null),
		user("u-pavel", "Pavel Novak", "portfolio-lead", "team-cloud", "suspended", 21 * day),
	];
}

export function seedAccessRules(): Array<AccessRule> {
	const createdAt = at("2026-12-03T10:00:00Z");
	const rule = (
		id: number,
		subjectKind: AccessRule["subjectKind"],
		subjectId: string | null,
		bundlePattern: string,
		sensitivity: AccessRule["sensitivity"],
		effect: AccessRule["effect"],
		reason: string,
		permission: AccessRule["permission"] = "read",
	): AccessRule => ({
		id,
		subjectKind,
		subjectId,
		bundlePattern,
		sensitivity,
		effect,
		permission,
		reason,
		createdAt,
	});
	return [
		rule(
			1,
			"everyone",
			null,
			"portfolio/*",
			null,
			"allow",
			"Portfolios are open to every employee.",
		),
		rule(
			2,
			"everyone",
			null,
			"account/*",
			"public",
			"allow",
			"Public account facts can be shared.",
		),
		rule(
			3,
			"team",
			"team-ferrostahl",
			"account/ferrostahl",
			null,
			"allow",
			"Account team works with its own customer.",
		),
		rule(
			4,
			"team",
			"team-alutech",
			"account/alutech",
			null,
			"allow",
			"Account team works with its own customer.",
		),
		rule(
			5,
			"role",
			"portfolio-lead",
			"account/*",
			"internal",
			"allow",
			"Portfolio leads may use non-confidential account context.",
		),
		rule(
			6,
			"team",
			"team-alutech",
			"account/ferrostahl",
			"confidential",
			"deny",
			"Competitor account: never expose confidential content.",
		),
		rule(
			7,
			"team",
			"team-ferrostahl",
			"account/alutech",
			"confidential",
			"deny",
			"Competitor account: never expose confidential content.",
		),
	];
}
