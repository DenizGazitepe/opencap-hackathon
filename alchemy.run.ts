import * as Cloudflare from "@alchemy.run/cloudflare";
import Console from "@opencap/console";
import { D1Database } from "@opencap/db/D1Database";
import Platform from "@opencap/platform";
import { BundlesBucket } from "@opencap/storage/BundlesBucket";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";

export default Alchemy.Stack(
	"OpencapHackathon",
	{
		providers: Cloudflare.providers(),
		state: Cloudflare.state(),
	},
	Effect.gen(function* () {
		const database = yield* D1Database;
		const bucket = yield* BundlesBucket;
		const platform = yield* Platform;
		const consoleApp = yield* Console;
		return {
			databaseName: database.databaseName,
			bundlesBucketName: bucket.bucketName,
			platformUrl: platform.url.as<string>(),
			consoleUrl: consoleApp.url.as<string>(),
		};
	}),
);
