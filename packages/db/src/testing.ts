import { D1 } from "@alchemy.run/cloudflare-runtime/core/bindings";
import { getPlatformProxy } from "@alchemy.run/cloudflare-runtime/core/platform-proxy";
import { NodeServices } from "@effect/platform-node";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Layer from "effect/Layer";
import * as Path from "effect/Path";
import { Db } from "./Db.ts";

const applyMigrations = Effect.fnUntraced(function* (database: D1Database) {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const dir = yield* path.fromFileUrl(new URL("../migrations", import.meta.url));
	const folders = (yield* fs.readDirectory(dir)).toSorted();
	for (const folder of folders) {
		const text = yield* fs.readFileString(path.join(dir, folder, "migration.sql"));
		const statements = text
			.split("--> statement-breakpoint")
			.map((statement) => statement.trim())
			.filter((statement) => statement.length > 0);
		yield* Effect.forEach(
			statements,
			(statement) => Effect.promise(() => database.prepare(statement).run()),
			{ discard: true },
		);
	}
});

/**
 * A fresh in-memory D1 database in a local workerd, with every migration
 * applied. For tests only: it starts workerd and needs no Cloudflare account.
 */
export class LocalD1 extends Context.Service<LocalD1, D1Database>()("@opencap/db/testing/LocalD1") {
	static readonly layer = Layer.effect(
		LocalD1,
		Effect.gen(function* () {
			const proxy = yield* Effect.acquireRelease(
				Effect.promise(() =>
					getPlatformProxy<{ DB: D1Database }>({
						bindings: [D1.local({ binding: "DB" })],
					}),
				),
				(instance) => Effect.promise(() => instance.dispose()),
			);
			yield* applyMigrations(proxy.env.DB);
			return proxy.env.DB;
		}),
	).pipe(Layer.provide(NodeServices.layer));
}

/** `Db` on a fresh local D1 (see {@link LocalD1}), which the layer also provides. */
export const DbTest = Layer.unwrap(Effect.map(LocalD1, Db.layerD1)).pipe(
	Layer.provideMerge(LocalD1.layer),
);
