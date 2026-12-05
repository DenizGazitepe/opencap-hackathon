import { expect, test } from "@playwright/test";

const pages = [
	{ path: "/", title: "Overview", crumbs: ["Overview"] },
	{ path: "/users", title: "Users", crumbs: ["Users"] },
	{ path: "/bundles", title: "Knowledge bundles", crumbs: ["Knowledge bundles"] },
	{ path: "/settings", title: "Settings", crumbs: ["Settings"] },
] as const;

for (const { path, title, crumbs } of pages) {
	test(`renders ${path} inside the app shell`, async ({ page }, testInfo) => {
		await page.goto(path);
		await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
		const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
		for (const crumb of crumbs) await expect(breadcrumb).toContainText(crumb);
		await expect(page.getByRole("button", { name: "Open user menu" })).toContainText(
			"Ines Kowalczyk",
		);
		await page.waitForLoadState("networkidle");
		await page.screenshot({
			path: testInfo.outputPath(`page${path.replaceAll("/", "-") || "-home"}.png`),
		});
	});
}

test("navigates with the sidebar and marks the active item", async ({ page }) => {
	await page.goto("/");
	const sidebar = page.locator("[data-slot=sidebar]").first();
	await sidebar.getByRole("link", { name: "Users" }).click();
	await expect(page).toHaveURL(/\/users$/);
	// Base UI renders boolean state as a bare attribute: present when active, absent otherwise.
	await expect(sidebar.getByRole("link", { name: "Users" })).toHaveAttribute("data-active");
	await expect(sidebar.getByRole("link", { name: "Overview" })).not.toHaveAttribute(
		"data-active",
	);
});

test("collapses the sidebar to icons", async ({ page }, testInfo) => {
	await page.goto("/bundles");
	const sidebar = page.locator("[data-slot=sidebar-container]");
	const expanded = (await sidebar.boundingBox())?.width ?? 0;
	await page.getByRole("button", { name: "Toggle Sidebar" }).click();
	await expect.poll(async () => (await sidebar.boundingBox())?.width ?? 0).toBeLessThan(60);
	expect(expanded).toBeGreaterThan(200);
	await page.waitForTimeout(400);
	await page.screenshot({ path: testInfo.outputPath("sidebar-collapsed.png") });
});

test("opens the user menu with profile and settings", async ({ page }, testInfo) => {
	await page.goto("/");
	await page.getByRole("button", { name: "Open user menu" }).click();
	const menu = page.getByRole("menu");
	await expect(menu.getByRole("menuitem", { name: "Profile" })).toBeVisible();
	await expect(menu.getByRole("menuitem", { name: "Settings" })).toBeVisible();
	await page.waitForTimeout(350);
	await page.screenshot({ path: testInfo.outputPath("user-menu.png") });
	await menu.getByRole("menuitem", { name: "Profile" }).click();
	await expect(page.getByRole("heading", { level: 1 })).toContainText("Ines Kowalczyk");
});

test("shows a not-found state for unknown routes", async ({ page }) => {
	await page.goto("/does-not-exist");
	await expect(page.getByText("Page not found")).toBeVisible();
});

test("renders final states with reduced motion", async ({ browser }) => {
	const context = await browser.newContext({ reducedMotion: "reduce", colorScheme: "dark" });
	const page = await context.newPage();
	await page.goto("http://localhost:5173/bundles");
	await expect(page.getByRole("table", { name: "Knowledge bundles" })).toBeVisible();
	const duration = await page.evaluate(() =>
		getComputedStyle(document.documentElement).getPropertyValue("--dur-ui").trim(),
	);
	expect(duration).toBe("0ms");
	await context.close();
});
