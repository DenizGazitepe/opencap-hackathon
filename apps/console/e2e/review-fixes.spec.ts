import { expect, test } from "@playwright/test";

test("finds users by email and bundles by id", async ({ page }) => {
	await page.goto("/users");
	await page
		.getByRole("searchbox", { name: "Search users" })
		.fill("leonie.brandt@cumulus.example");
	const users = page.getByRole("table", { name: "Users" });
	await expect(users.getByRole("row")).toHaveCount(2);
	await expect(users).toContainText("Leonie Brandt");

	await page.goto("/bundles");
	await page.getByRole("searchbox", { name: "Search bundles" }).fill("portfolio/sap");
	const bundles = page.getByRole("table", { name: "Knowledge bundles" });
	await expect(bundles.getByRole("row")).toHaveCount(2);
	await expect(bundles).toContainText("SAP");
});

test("opens a record from the table with the keyboard", async ({ page }) => {
	await page.goto("/bundles");
	const link = page.getByRole("link", { name: "Ferrostahl", exact: true });
	await link.focus();
	await expect(link).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page.getByRole("heading", { level: 1, name: "Ferrostahl" })).toBeVisible();
});

test("moves the status filter with arrow keys", async ({ page }) => {
	await page.goto("/users");
	await expect(page.getByRole("table", { name: "Users" }).getByRole("row")).toHaveCount(9);
	await page.getByRole("radio", { name: /All/ }).focus();
	await page.keyboard.press("ArrowRight");
	await expect(page.getByRole("radio", { name: /Active/ })).toBeFocused();
	await expect(page.getByRole("radio", { name: /Active/ })).toBeChecked();
	await expect(page).toHaveURL(/status=active/);
});

test("returns focus to the opener after closing a dialog", async ({ page }) => {
	await page.goto("/users");
	const invite = page.getByRole("button", { name: "Invite user" });
	await invite.focus();
	await page.keyboard.press("Enter");
	await expect(page.getByRole("dialog", { name: "Invite user" })).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(page.getByRole("dialog")).toBeHidden();
	await expect(invite).toBeFocused();
});

test("links field errors to their controls", async ({ page }) => {
	await page.goto("/users");
	await page.getByRole("button", { name: "Invite user" }).click();
	const dialog = page.getByRole("dialog", { name: "Invite user" });
	await dialog.getByRole("button", { name: "Send invite" }).click();
	await expect(dialog.getByLabel("Full name")).toHaveAccessibleDescription(
		"Enter the person's full name.",
	);
});

test("updates the breadcrumb after a rename", async ({ page }) => {
	await page.goto("/users/u-amira");
	const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
	await expect(breadcrumb).toContainText("Amira Haddad");
	await page.getByRole("button", { name: "Edit" }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByLabel("Full name").fill("Amira Haddad-Rossi");
	await dialog.getByRole("button", { name: "Save changes" }).click();
	await expect(breadcrumb).toContainText("Amira Haddad-Rossi");
});

test("re-enabling exposure keeps the real sync state", async ({ page }) => {
	await page.goto(`/bundles/${encodeURIComponent("portfolio/web")}`);
	const header = page.getByRole("heading", { level: 1, name: "Web" }).locator("..");
	await expect(header).toContainText("Sync failed");
	const exposure = page.getByRole("switch", { name: /Expose to agents/ });
	await exposure.click();
	await expect(header).toContainText("Disabled");
	await exposure.click();
	await expect(header).toContainText("Sync failed");
	await expect(page.getByRole("alert")).toContainText("Last sync failed.");
});

test("the seeded sync completes", async ({ page }) => {
	await page.goto(`/bundles/${encodeURIComponent("portfolio/operations")}`);
	const header = page.getByRole("heading", { level: 1, name: "Operations" }).locator("..");
	await expect(header).toContainText("Connected", { timeout: 8000 });
	await expect(page.getByRole("button", { name: "Sync now" })).toBeEnabled();
});

test("closes the mobile sidebar after navigating", async ({ browser }) => {
	const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
	const page = await context.newPage();
	await page.goto("http://localhost:5173/");
	await page.getByRole("button", { name: "Toggle Sidebar" }).click();
	const mobileSidebar = page.locator("[data-mobile=true]");
	await expect(mobileSidebar).toBeVisible();
	await mobileSidebar.getByRole("link", { name: "Users" }).click();
	await expect(page.getByRole("heading", { level: 1, name: "Users" })).toBeVisible();
	await expect(mobileSidebar).toBeHidden();
	await context.close();
});

test("keeps a collapsed sidebar collapsed after reload", async ({ page }) => {
	await page.goto("/bundles");
	const sidebar = page.locator("[data-slot=sidebar-container]");
	await page.getByRole("button", { name: "Toggle Sidebar" }).click();
	await expect.poll(async () => (await sidebar.boundingBox())?.width ?? 0).toBeLessThan(60);
	await page.reload();
	await expect(page.getByRole("heading", { level: 1, name: "Knowledge bundles" })).toBeVisible();
	expect((await sidebar.boundingBox())?.width ?? 0).toBeLessThan(60);
});

test("has a single main landmark", async ({ page }) => {
	await page.goto("/");
	await expect(page.getByRole("main")).toHaveCount(1);
});
