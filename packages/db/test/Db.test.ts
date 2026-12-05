import { assert, layer } from "@effect/vitest";
import { eq, sql } from "drizzle-orm";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import { Db } from "../src/Db.ts";
import * as schema from "../src/schema.ts";
import { DbTest } from "../src/testing.ts";

const insertBundle = Effect.fnUntraced(function* (id: string) {
	const db = yield* Db;
	yield* db.insert(schema.bundles).values({
		id,
		group: "portfolio",
		title: id,
		description: `The ${id} bundle`,
	});
});

layer(DbTest, { timeout: 60_000 })("Db on local D1", (it) => {
	it.effect("migrations create every schema table", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			const tables = yield* db.all<{ name: string }>(
				sql`select name from sqlite_master where type = 'table' and name not like 'sqlite_%' and name not like '_cf_%' and name not like 'concepts_fts%' order by name`,
			);
			assert.deepStrictEqual(
				tables.map((table) => table.name),
				[
					"access_log",
					"access_rules",
					"bundles",
					"concept_aliases",
					"concept_links",
					"concepts",
					"session_bundles",
					"session_drafts",
					"session_steps",
					"sessions",
					"teams",
					"users",
					"view_tokens",
				],
			);
		}),
	);

	it.effect("writes and reads through Drizzle's Effect D1 driver", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			const generatedAt = DateTime.toDateUtc(DateTime.makeUnsafe("2026-11-17T09:00:00Z"));
			yield* insertBundle("portfolio/cloud");
			yield* db.insert(schema.concepts).values([
				{
					id: "portfolio/cloud/items/finops",
					bundleId: "portfolio/cloud",
					path: "items/finops",
					title: "3C.FinOps",
					sensitivity: "internal",
					tags: ["cloud", "finops"],
					frontmatter: { maturity: "established" },
					body: "Builds enterprise FinOps practices.",
					generatedAt,
				},
				{
					id: "portfolio/cloud/items/onprem",
					bundleId: "portfolio/cloud",
					path: "items/onprem",
					title: "3C.onprem",
					sensitivity: "public",
					body: "Sovereign private clouds. See [FinOps](finops.md).",
				},
			]);
			yield* db.insert(schema.conceptLinks).values({
				fromConceptId: "portfolio/cloud/items/onprem",
				toPath: "items/finops",
				toConceptId: "portfolio/cloud/items/finops",
				label: "FinOps",
			});
			yield* db.insert(schema.teams).values({ id: "sap", name: "SAP portfolio team" });
			yield* db
				.insert(schema.users)
				.values({ id: "claudia", name: "Claudia", teamId: "sap" });
			const [rule] = yield* db
				.insert(schema.accessRules)
				.values({
					subjectKind: "everyone",
					bundlePattern: "portfolio/*",
					effect: "allow",
					reason: "Portfolios are open to all 3C employees.",
				})
				.returning();
			yield* db.insert(schema.sessions).values({
				id: "session-1",
				userId: "claudia",
				tokenHash: "hash-1",
				expiresAt: generatedAt,
			});
			yield* db
				.insert(schema.sessionBundles)
				.values({ sessionId: "session-1", bundleId: "portfolio/cloud" });
			yield* db.insert(schema.accessLog).values({
				sessionId: "session-1",
				userId: "claudia",
				action: "open",
				bundleId: "portfolio/cloud",
				conceptId: "portfolio/cloud/items/finops",
				decision: "allowed",
				ruleId: rule?.id ?? null,
				reason: "Portfolios are open to all 3C employees.",
			});

			const bundle = yield* db.query.bundles.findFirst({
				where: { id: "portfolio/cloud" },
				with: { concepts: { orderBy: { path: "asc" } } },
			});
			const link = yield* db.query.conceptLinks.findFirst({ with: { to: true } });
			const session = yield* db.query.sessions.findFirst({
				where: { id: "session-1" },
				with: { user: { with: { team: true } }, selectedBundles: true, accessLog: true },
			});

			assert.deepStrictEqual(
				bundle?.concepts.map((concept) => concept.path),
				["items/finops", "items/onprem"],
			);
			const [finops, onprem] = bundle?.concepts ?? [];
			assert.deepStrictEqual(finops?.tags, ["cloud", "finops"]);
			assert.deepStrictEqual(finops?.frontmatter, { maturity: "established" });
			assert.strictEqual(finops?.generatedAt?.toISOString(), "2026-11-17T09:00:00.000Z");
			assert.deepStrictEqual(onprem?.tags, []);
			assert.instanceOf(bundle?.registeredAt, Date);
			assert.strictEqual(link?.to?.title, "3C.FinOps");
			assert.strictEqual(session?.user.team?.name, "SAP portfolio team");
			assert.deepStrictEqual(
				session?.selectedBundles.map((row) => row.bundleId),
				["portfolio/cloud"],
			);
			assert.strictEqual(session?.accessLog[0]?.decision, "allowed");
		}),
	);

	it.effect("check constraints reject values outside the enums and null ids", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			yield* insertBundle("portfolio/web");
			const error = yield* Effect.flip(
				db.run(
					sql`insert into concepts (id, bundle_id, path, title, sensitivity, body) values ('portfolio/web/x', 'portfolio/web', 'x', 'X', 'secret', '')`,
				),
			);
			assert.include(String(error.cause), "CHECK constraint failed");
			const nullId = yield* Effect.flip(
				db.run(
					sql`insert into bundles (id, "group", title, description) values (null, 'portfolio', 'X', 'X')`,
				),
			);
			assert.include(String(nullId.cause), "CHECK constraint failed: bundles_id_check");
		}),
	);

	it.effect("deletes cascade, but the access log survives its bundle, session and user", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			yield* insertBundle("portfolio/sap");
			yield* db.insert(schema.concepts).values([
				{
					id: "portfolio/sap/items/rise",
					bundleId: "portfolio/sap",
					path: "items/rise",
					title: "RISE",
					sensitivity: "public",
					body: "See [clean core](clean-core.md).",
				},
				{
					id: "portfolio/sap/items/clean-core",
					bundleId: "portfolio/sap",
					path: "items/clean-core",
					title: "Clean core",
					sensitivity: "public",
					body: "",
				},
			]);
			yield* db.insert(schema.conceptLinks).values({
				fromConceptId: "portfolio/sap/items/rise",
				toPath: "items/clean-core",
				toConceptId: "portfolio/sap/items/clean-core",
			});
			yield* db.insert(schema.users).values({ id: "delphine", name: "Delphine" });
			yield* db.insert(schema.sessions).values({
				id: "session-2",
				userId: "delphine",
				tokenHash: "hash-2",
				expiresAt: DateTime.toDateUtc(DateTime.makeUnsafe("2026-12-31T00:00:00Z")),
			});
			yield* db
				.insert(schema.sessionBundles)
				.values({ sessionId: "session-2", bundleId: "portfolio/sap" });
			yield* db.insert(schema.accessLog).values({
				sessionId: "session-2",
				userId: "delphine",
				action: "open",
				bundleId: "portfolio/sap",
				conceptId: "portfolio/sap/items/rise",
				decision: "allowed",
				reason: "Portfolios are open to all 3C employees.",
			});

			yield* db.delete(schema.bundles).where(eq(schema.bundles.id, "portfolio/sap"));

			const concepts = yield* db
				.select()
				.from(schema.concepts)
				.where(eq(schema.concepts.bundleId, "portfolio/sap"));
			const links = yield* db
				.select()
				.from(schema.conceptLinks)
				.where(eq(schema.conceptLinks.fromConceptId, "portfolio/sap/items/rise"));
			const selections = yield* db
				.select()
				.from(schema.sessionBundles)
				.where(eq(schema.sessionBundles.sessionId, "session-2"));
			const log = yield* db
				.select()
				.from(schema.accessLog)
				.where(eq(schema.accessLog.sessionId, "session-2"));
			assert.deepStrictEqual(concepts, []);
			assert.deepStrictEqual(links, []);
			assert.deepStrictEqual(selections, []);
			assert.strictEqual(log.length, 1);

			yield* db.delete(schema.users).where(eq(schema.users.id, "delphine"));
			const sessions = yield* db
				.select()
				.from(schema.sessions)
				.where(eq(schema.sessions.id, "session-2"));
			const logAfterUserDelete = yield* db
				.select()
				.from(schema.accessLog)
				.where(eq(schema.accessLog.sessionId, "session-2"));
			assert.deepStrictEqual(sessions, []);
			assert.strictEqual(logAfterUserDelete.length, 1);
		}),
	);
});
