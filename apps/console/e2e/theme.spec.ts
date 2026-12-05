import { expect, test } from "@playwright/test";

const theme = (page: import("@playwright/test").Page) =>
	page.evaluate(() => document.documentElement.dataset["theme"]);

test("follows the system theme by default", async ({ browser }) => {
	for (const colorScheme of ["light", "dark"] as const) {
		const context = await browser.newContext({ colorScheme });
		const page = await context.newPage();
		await page.goto("http://localhost:5173/bundles");
		expect(await theme(page)).toBe(colorScheme);
		await context.close();
	}
});

test("switches theme from the top bar and keeps it after reload", async ({ page }, testInfo) => {
	await page.goto("/bundles");
	expect(await theme(page)).toBe("dark");
	await page.getByRole("button", { name: "Switch to light theme" }).click();
	expect(await theme(page)).toBe("light");
	await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
	await page.reload();
	expect(await theme(page)).toBe("light");
	await expect(
		page.getByRole("table", { name: "Knowledge bundles" }).getByRole("row"),
	).toHaveCount(10);
	await page.screenshot({ path: testInfo.outputPath("light-bundles.png") });
	await page.getByRole("button", { name: "Switch to dark theme" }).click();
	expect(await theme(page)).toBe("dark");
});

test("chooses System, Light or Dark in settings", async ({ browser }) => {
	const context = await browser.newContext({ colorScheme: "dark" });
	const page = await context.newPage();
	await page.goto("http://localhost:5173/settings");
	const group = page.getByRole("radiogroup", { name: "Theme" });
	await expect(group.getByRole("radio", { name: "System" })).toBeChecked();
	await group.getByRole("radio", { name: "Light" }).click();
	expect(await theme(page)).toBe("light");
	await group.getByRole("radio", { name: "System" }).click();
	expect(await theme(page)).toBe("dark");
	expect(await page.evaluate(() => localStorage.getItem("opencap:theme"))).toBeNull();
	await context.close();
});

test("renders detail pages and dialogs in the light theme", async ({ browser }, testInfo) => {
	const context = await browser.newContext({
		colorScheme: "light",
		viewport: { width: 1440, height: 900 },
		deviceScaleFactor: 2,
	});
	const page = await context.newPage();
	await page.goto("http://localhost:5173/users/u-leonie");
	await expect(page.getByRole("heading", { level: 1 })).toContainText("Leonie Brandt");
	await page.waitForLoadState("networkidle");
	await page.screenshot({ path: testInfo.outputPath("light-user.png"), fullPage: true });
	await page.goto("http://localhost:5173/");
	await page.waitForLoadState("networkidle");
	await page.screenshot({ path: testInfo.outputPath("light-overview.png") });
	await page.goto("http://localhost:5173/users");
	await page.getByRole("button", { name: "Invite user" }).click();
	await page.getByRole("dialog").getByRole("button", { name: "Send invite" }).click();
	await page.waitForTimeout(400);
	await page.screenshot({ path: testInfo.outputPath("light-dialog.png") });
	await context.close();
});
