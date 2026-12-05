import * as Cloudflare from "@alchemy.run/cloudflare";
import { fileURLToPath } from "node:url";

/**
 * The console as a Cloudflare Worker serving the Vite build as static assets.
 * Unknown paths fall back to index.html so the client router handles deep
 * links such as /bundles/account%2Fferrostahl.
 */
export default class Console extends Cloudflare.Website.Vite<Console>()("Console", {
	rootDir: fileURLToPath(new URL("..", import.meta.url)),
	compatibility: { date: "2026-12-03" },
	assets: { notFoundHandling: "single-page-application" },
}) {}
