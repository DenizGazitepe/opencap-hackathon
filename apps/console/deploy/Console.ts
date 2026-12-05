import * as Cloudflare from "@alchemy.run/cloudflare";
import Platform from "@opencap/platform";
import * as Effect from "effect/Effect";
import { fileURLToPath } from "node:url";

/**
 * The console as a Cloudflare Worker serving the Vite build as static assets.
 * Unknown paths fall back to index.html so the client router handles deep
 * links such as /bundles/account%2Fferrostahl.
 */
export default class Console extends Cloudflare.Website.Vite<Console>()(
	"Console",
	Effect.gen(function* () {
		const platform = yield* Platform;
		return {
			rootDir: fileURLToPath(new URL("..", import.meta.url)),
			compatibility: { date: "2026-12-03" },
			assets: { notFoundHandling: "single-page-application" },
			env: {
				VITE_PLATFORM_URL: platform.url.as<string>(),
			},
		};
	}),
) {}
