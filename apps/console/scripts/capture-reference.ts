/**
 * Captures the design reference for the `reference-to-code` skill: timestamped
 * frames of the animated product demos on lio.ai and their source CSS and
 * scripts. Run with `bun run capture:reference`; it overwrites the files in
 * `.agents/skills/reference-to-code/references/`.
 */
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const URL = "https://www.lio.ai/product/invoice-agents";
const OUT = fileURLToPath(
	new globalThis.URL("../../../.agents/skills/reference-to-code/references/", import.meta.url),
);
const FRAME_TIMES_MS = [0, 800, 1800, 3500, 6000];

const browser = await chromium.launch();
const page = await browser.newPage({
	viewport: { width: 1440, height: 900 },
	deviceScaleFactor: 2,
	reducedMotion: "no-preference",
});
await page.goto(URL, { waitUntil: "networkidle", timeout: 90_000 });
// The consent banner is a fixed element that overlaps the demos; hide it without consenting.
await page.addStyleTag({
	content: `[class*="cookie" i], [id*="cookie" i], [aria-label*="cookie" i] { display: none !important; }`,
});
await page.screenshot({ path: `${OUT}screens/page-hero.jpg`, type: "jpeg", quality: 78 });

const demos = page.locator("iframe:not([src*='framer.com'])");
const count = await demos.count();
const index: Array<{ demo: number; text: string; frames: Array<string> }> = [];

for (let demo = 0; demo < count; demo++) {
	const element = demos.nth(demo);
	await element.scrollIntoViewIfNeeded();
	const handle = await element.elementHandle();
	const frame = await handle?.contentFrame();
	const started = Date.now();
	const frames: Array<string> = [];
	for (const at of FRAME_TIMES_MS) {
		const wait = at - (Date.now() - started);
		if (wait > 0) await page.waitForTimeout(wait);
		const file = `frames/demo${demo}-t${String(at).padStart(4, "0")}ms.jpg`;
		await element.screenshot({ path: `${OUT}${file}`, type: "jpeg", quality: 78 });
		frames.push(file);
	}
	if (frame) {
		const source = await frame.evaluate(() => ({
			css: Array.from(
				document.querySelectorAll("style"),
				(style) => style.textContent ?? "",
			).join("\n/* ---- */\n"),
			js: Array.from(document.scripts, (script) => script.textContent ?? "")
				.filter((text) => text.length > 1000)
				.join("\n// ----\n"),
			text: document.body.innerText.replace(/\s+/g, " ").slice(0, 240),
		}));
		// Stored as .txt so formatters and linters leave the original sources untouched.
		await Bun.write(`${OUT}source/demo${demo}.css.txt`, source.css);
		await Bun.write(`${OUT}source/demo${demo}.js.txt`, source.js);
		index.push({ demo, text: source.text, frames });
	}
}

await Bun.write(
	`${OUT}frames/index.json`,
	`${JSON.stringify({ url: URL, capturedAt: new Date().toISOString(), demos: index }, null, "\t")}\n`,
);
await browser.close();
console.log(`Captured ${count} demos into ${OUT}`);
