import * as Cloudflare from "@alchemy.run/cloudflare";
import { D1Database } from "@opencap/db/D1Database";
import Platform from "@opencap/platform";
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
		const platform = yield* Platform;
		return { databaseName: database.databaseName, platformUrl: platform.url.as<string>() };
	}),
);
