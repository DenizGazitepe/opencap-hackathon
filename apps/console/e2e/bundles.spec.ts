import { expect, type Page, test } from "@playwright/test";

/** Configures the console mock adapter (latency, injected failures) before the app loads. */
const setMockOptions = (page: Page, options: { latencyMs?: number; fail?: Array<string> }) =>
	page.addInitScript(
		(value) => sessionStorage.setItem("opencap:mock", value),
		JSON.stringify(options),
	);

test("lists bundles with loading, filters and status", async ({ page }, testInfo) => {
	await setMockOptions(page, { latencyMs: 1500 });
	await page.goto("/bundles");
	const table = page.getByRole("table", { name: "Knowledge bundles" });
	await expect(table).toHaveAttribute("aria-busy", "true");
	await page.screenshot({ path: testInfo.outputPath("bundles-loading.png") });

	await expect(table.getByRole("row")).toHaveCount(10); // header + 9 bundles
	await expect(table.getByRole("row", { name: /Web/ })).toContainText("Sync failed");
	await page.screenshot({ path: testInfo.outputPath("bundles-list.png") });

	await page.getByRole("radio", { name: /Accounts/ }).click();
	await expect(page).toHaveURL(/group=account/);
	await expect(table.getByRole("row")).toHaveCount(3);
});

test("opens a bundle with overview, MCP, source and access rules", async ({ page }, testInfo) => {
	await page.goto("/bundles");
	await page.getByRole("row", { name: /Ferrostahl/ }).click();
	await expect(page.getByRole("heading", { level: 1, name: "Ferrostahl" })).toBeVisible();
	await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText(
		"Knowledge bundles/Ferrostahl",
	);
	for (const panel of ["Overview", "MCP", "Source", "Access rules"]) {
		await expect(page.getByRole("heading", { level: 2, name: panel })).toBeVisible();
	}
	await expect(
		page.getByRole("definition").filter({ hasText: /^account\/ferrostahl$/ }),
	).toBeVisible();
	await page.screenshot({ path: testInfo.outputPath("bundle-detail.png"), fullPage: true });
});

test("syncs a bundle: Syncing then Connected", async ({ page }, testInfo) => {
	await page.goto(`/bundles/${encodeURIComponent("portfolio/robotics")}`);
	const header = page.getByRole("heading", { level: 1, name: "Robotics" }).locator("..");
	await expect(header).toContainText("Stale");
	await page.getByRole("button", { name: "Sync now" }).click();
	await expect(header).toContainText("Syncing");
	await page.screenshot({ path: testInfo.outputPath("bundle-syncing.png") });
	await expect(header).toContainText("Connected", { timeout: 8000 });
});

test("shows the last sync error for a failed bundle", async ({ page }) => {
	await page.goto(`/bundles/${encodeURIComponent("portfolio/web")}`);
	await expect(page.getByRole("alert")).toContainText("Last sync failed.");
});

test("toggles MCP exposure", async ({ page }) => {
	await page.goto(`/bundles/${encodeURIComponent("portfolio/sap")}`);
	const exposure = page.getByRole("switch", { name: /Expose to agents/ });
	await expect(exposure).toBeChecked();
	await exposure.click();
	await expect(exposure).not.toBeChecked();
	await expect(page.getByText("SAP is hidden from agents")).toBeVisible();
	await expect(page.getByRole("heading", { level: 1, name: "SAP" }).locator("..")).toContainText(
		"Disabled",
	);
});

test("registers a bundle from the side sheet", async ({ page }, testInfo) => {
	await page.goto("/bundles");
	await page.getByRole("button", { name: "Register bundle" }).click();
	const sheet = page.getByRole("dialog", { name: "Register bundle" });
	await expect(sheet).toBeVisible();

	await sheet.getByRole("button", { name: "Register bundle" }).click();
	await expect(
		sheet.getByText("Use account/<name> or portfolio/<name>, lowercase."),
	).toBeVisible();
	await page.waitForTimeout(350);
	await page.screenshot({ path: testInfo.outputPath("bundle-sheet.png") });

	await sheet.getByLabel("Bundle id").fill("portfolio/security");
	await sheet.getByLabel("Title").fill("Security");
	await sheet
		.getByLabel("Description")
		.fill("Security services, managed detection and response, identity.");
	await sheet.getByLabel("Git repository").fill("github.com/cumulus/security-brain");
	await sheet.getByLabel("Folder").fill("bundle");
	await sheet.getByRole("button", { name: "Register bundle" }).click();

	await expect(page).toHaveURL(/\/bundles\/portfolio%2Fsecurity$/);
	await expect(page.getByRole("heading", { level: 1, name: "Security" })).toBeVisible();
	await expect(page.getByText("Registered portfolio/security")).toBeVisible();
});

test("shows an error state with retry when the API fails", async ({ page }, testInfo) => {
	await setMockOptions(page, { fail: ["listBundles"] });
	await page.goto("/bundles");
	const alert = page.getByRole("alert");
	await expect(alert).toContainText("Could not load data", { timeout: 10_000 });
	await expect(alert).toContainText("mock failure for listBundles");
	await expect(alert.getByRole("button", { name: "Try again" })).toBeVisible();
	await page.screenshot({ path: testInfo.outputPath("bundles-error.png") });
});

test("views, edits, creates and deletes bundle files", async ({ page }) => {
	await page.goto(`/bundles/${encodeURIComponent("account/ferrostahl")}`);
	await expect(page.getByRole("heading", { level: 2, name: "Files" })).toBeVisible();

	const fileList = page.getByRole("listbox", { name: "Bundle files" });
	await expect(fileList.getByRole("option", { name: /index\.md/ })).toBeVisible();
	await fileList.getByRole("option", { name: /overview\/summary\.md/ }).click();

	const editor = page.getByLabel("Markdown content of overview/summary.md");
	await expect(editor).toContainText("Ferrostahl Overview");
	await editor.fill(
		"---\ntitle: Ferrostahl Updated\nsensitivity: internal\n---\n\nEdited body.\n",
	);
	await page.getByRole("button", { name: "Save" }).click();
	await expect(page.getByText("Saved overview/summary.md")).toBeVisible();

	await page.getByRole("button", { name: "New file" }).click();
	await page.getByLabel("New file path").fill("notes/strategy.md");
	await page.getByRole("button", { name: "Create" }).click();
	await expect(page.getByText("Created notes/strategy.md")).toBeVisible();
	await expect(fileList.getByRole("option", { name: /notes\/strategy\.md/ })).toBeVisible();

	await page.getByRole("button", { name: "Delete" }).click();
	await expect(page.getByText("Deleted notes/strategy.md")).toBeVisible();
	await expect(fileList.getByRole("option", { name: /notes\/strategy\.md/ })).toHaveCount(0);
});
