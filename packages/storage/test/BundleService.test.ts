import { assert, layer } from "@effect/vitest";
import { bundles, conceptAliases, conceptLinks, concepts, Db, teams } from "@opencap/db";
import { DbTest } from "@opencap/db/testing";
import { eq } from "drizzle-orm";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import {
	BundleFileNotFound,
	BundleService,
	BundleStore,
	InvalidBundlePath,
	normalizeBundleFilePath,
	parseOkfDocument,
} from "../src/index.ts";

const StorageTestLayer = BundleService.layer.pipe(
	Layer.provideMerge(BundleStore.layerMemory),
	Layer.provideMerge(DbTest),
);

layer(StorageTestLayer)("BundleService", (it) => {
	it.effect("normalizes valid paths and rejects unsafe paths", () =>
		Effect.gen(function* () {
			assert.strictEqual(
				yield* normalizeBundleFilePath("profile/company-profile.md"),
				"profile/company-profile.md",
			);
			assert.strictEqual(yield* normalizeBundleFilePath("  index.md  "), "index.md");

			for (const bad of [
				"",
				"   ",
				"/etc/passwd",
				"../secret.md",
				"profile/../secret.md",
				"profile//a.md",
				"profile\\a.md",
				"profile/",
				"./index.md",
			]) {
				const error = yield* Effect.flip(normalizeBundleFilePath(bad));
				assert.instanceOf(error, InvalidBundlePath);
			}
		}),
	);

	it.effect("parses OKF frontmatter, defaults and relative links", () =>
		Effect.sync(() => {
			const parsed = parseOkfDocument(
				"items/landing-zone.md",
				`---
type: Portfolio Item
title: "3C.LandingZone"
description: "Enterprise landing zones"
tags: [cloud, landing-zone]
aliases: [items/old-lz, items/legacy-lz.md]
sensitivity: confidential
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

Part of [3C.Cloud](../overview/portfolio-overview.md#top), also see [duplicate](../overview/portfolio-overview.md), [external](https://example.com), [folder](../overview/) and ![img](diagram.png).
`,
			);
			assert.strictEqual(parsed.type, "Portfolio Item");
			assert.strictEqual(parsed.title, "3C.LandingZone");
			assert.strictEqual(parsed.description, "Enterprise landing zones");
			assert.strictEqual(parsed.sensitivity, "confidential");
			assert.deepStrictEqual(parsed.tags, ["cloud", "landing-zone"]);
			assert.deepStrictEqual(parsed.aliases, ["items/old-lz", "items/legacy-lz"]);
			assert.strictEqual(parsed.generatedAt?.toISOString(), "2026-11-17T09:00:00.000Z");
			assert.strictEqual(parsed.staleAfter?.toISOString(), "2027-05-17T09:00:00.000Z");
			assert.deepStrictEqual(parsed.links, [
				{ toPath: "overview/portfolio-overview.md", label: "3C.Cloud" },
			]);

			const draft = parseOkfDocument("notes/quick-draft.md", "# Draft Title\n\nJust text.");
			assert.strictEqual(draft.title, "Draft Title");
			assert.strictEqual(draft.sensitivity, "confidential");
			assert.deepStrictEqual(draft.tags, []);
		}),
	);

	it.effect("stores files in object storage and keeps D1 concepts, links and stats in sync", () =>
		Effect.gen(function* () {
			const service = yield* BundleService;
			const db = yield* Db;

			yield* db.insert(teams).values({ id: "cloud-team", name: "Cloud" });
			const bundle = yield* service.upsertBundle({
				group: "portfolio",
				name: "cloud",
				title: "3C Cloud",
				description: "Cloud portfolio bundle",
				ownerTeam: "cloud-team",
			});
			assert.strictEqual(bundle.id, "portfolio/cloud");
			assert.strictEqual(bundle.ownerTeam, "cloud-team");

			// Reserved index.md updates okfVersion without creating a concept row.
			yield* service.writeFile(
				"portfolio/cloud",
				"index.md",
				`---\nokf_version: "0.2"\n---\n# Cloud\n`,
			);

			// Write a concept that links to a target not yet written.
			yield* service.writeFile(
				"portfolio/cloud",
				"items/landing-zone.md",
				`---
type: Portfolio Item
title: Landing Zone
description: Secure cloud foundation
tags: [cloud]
sensitivity: internal
---

See [Overview](../overview/portfolio-overview.md).
`,
			);

			// Now write the target concept; the earlier link should resolve to it.
			yield* service.writeFile(
				"portfolio/cloud",
				"overview/portfolio-overview.md",
				`---
type: Overview
title: Cloud Overview
sensitivity: public
aliases: [overview/old-overview]
---

Overview body.
`,
			);

			const files = yield* service.listFiles("portfolio/cloud");
			assert.deepStrictEqual(
				files.map((file) => file.path),
				["index.md", "items/landing-zone.md", "overview/portfolio-overview.md"],
			);

			const read = yield* service.readFile("portfolio/cloud", "items/landing-zone.md");
			assert.include(read.content, "Landing Zone");

			const refreshed = yield* service.getBundle("portfolio/cloud");
			assert.strictEqual(refreshed.okfVersion, "0.2");
			assert.strictEqual(refreshed.conceptCount, 2);
			assert.isAbove(refreshed.sizeBytes, 0);

			const indexedConcepts = yield* db
				.select()
				.from(concepts)
				.where(eq(concepts.bundleId, "portfolio/cloud"));
			assert.strictEqual(indexedConcepts.length, 2);

			const indexedLinks = yield* db
				.select()
				.from(conceptLinks)
				.where(eq(conceptLinks.fromConceptId, "portfolio/cloud/items/landing-zone"));
			assert.strictEqual(indexedLinks.length, 1);
			assert.strictEqual(
				indexedLinks[0]?.toConceptId,
				"portfolio/cloud/overview/portfolio-overview",
			);

			const indexedAliases = yield* db
				.select()
				.from(conceptAliases)
				.where(eq(conceptAliases.bundleId, "portfolio/cloud"));
			assert.strictEqual(indexedAliases.length, 1);
			assert.strictEqual(indexedAliases[0]?.alias, "overview/old-overview");

			// Deleting root index.md clears okfVersion.
			yield* service.deleteFile("portfolio/cloud", "index.md");
			assert.isNull((yield* service.getBundle("portfolio/cloud")).okfVersion);

			// Deleting a file removes both the R2 object and the D1 concept row.
			yield* service.deleteFile("portfolio/cloud", "items/landing-zone.md");
			const afterDelete = yield* service.getBundle("portfolio/cloud");
			assert.strictEqual(afterDelete.conceptCount, 1);

			const missing = yield* Effect.flip(
				service.readFile("portfolio/cloud", "items/landing-zone.md"),
			);
			assert.instanceOf(missing, BundleFileNotFound);

			// Deleting the bundle removes the D1 row and clears R2.
			yield* service.deleteBundle("portfolio/cloud");
			const remainingBundles = yield* db.select().from(bundles);
			assert.strictEqual(remainingBundles.length, 0);
			const store = yield* BundleStore;
			const remainingObjects = yield* store.list("portfolio/cloud/");
			assert.strictEqual(remainingObjects.length, 0);
		}),
	);

	it.effect("indexes concepts with more links and aliases than one D1 query can bind", () =>
		Effect.gen(function* () {
			const service = yield* BundleService;
			const db = yield* Db;

			yield* service.upsertBundle({
				group: "account",
				name: "many-links",
				title: "Many links",
				description: "A concept with many links and aliases",
			});
			const links = Array.from({ length: 30 }, (_, i) => `[Note ${i}](notes/note-${i}.md)`);
			const aliases = Array.from({ length: 100 }, (_, i) => `old/recap-${i}`);
			yield* service.writeFile(
				"account/many-links",
				"interviews/recap.md",
				`---\ntype: Interview Recap\ntitle: Recap\naliases: [${aliases.join(", ")}]\n---\n\n${links.join("\n")}\n`,
			);

			const id = "account/many-links/interviews/recap";
			const indexedLinks = yield* db
				.select()
				.from(conceptLinks)
				.where(eq(conceptLinks.fromConceptId, id));
			assert.strictEqual(indexedLinks.length, 30);
			const indexedAliases = yield* db
				.select()
				.from(conceptAliases)
				.where(eq(conceptAliases.conceptId, id));
			assert.strictEqual(indexedAliases.length, 100);
		}),
	);
});
