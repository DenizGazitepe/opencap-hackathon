import { expect, test } from "@playwright/test";

test("lists users and filters by search and status", async ({ page }, testInfo) => {
	await page.goto("/users");
	const table = page.getByRole("table", { name: "Users" });
	await expect(table.getByRole("row")).toHaveCount(9); // header + 8 users
	await page.screenshot({ path: testInfo.outputPath("users-list.png") });

	await page.getByRole("searchbox", { name: "Search users" }).fill("alutech");
	await expect(page).toHaveURL(/q=alutech/);
	await expect(table.getByRole("row")).toHaveCount(3);

	await page.getByRole("searchbox", { name: "Search users" }).fill("");
	await page.getByRole("radio", { name: /Invited/ }).click();
	await expect(page).toHaveURL(/status=invited/);
	await expect(table.getByRole("row")).toHaveCount(3);

	await page.getByRole("searchbox", { name: "Search users" }).fill("nobody-matches");
	await expect(page.getByText("No users match your filters")).toBeVisible();
});

test("sorts by column header", async ({ page }) => {
	await page.goto("/users");
	const firstName = page.getByRole("table", { name: "Users" }).getByRole("row").nth(1);
	await expect(firstName).toContainText("Amira Haddad");
	await page.getByRole("button", { name: "Name" }).click();
	await expect(firstName).toContainText("Yuki Tanaka");
});

test("validates and creates a user in a dialog", async ({ page }, testInfo) => {
	await page.goto("/users");
	await page.getByRole("button", { name: "Invite user" }).click();
	const dialog = page.getByRole("dialog", { name: "Invite user" });
	await expect(dialog).toBeVisible();

	await dialog.getByRole("button", { name: "Send invite" }).click();
	await expect(dialog.getByText("Enter the person's full name.")).toBeVisible();
	await expect(dialog.getByText("Enter a valid email address.")).toBeVisible();
	await page.waitForTimeout(350);
	await page.screenshot({ path: testInfo.outputPath("user-dialog-errors.png") });

	await dialog.getByLabel("Full name").fill("Sam Okafor");
	await dialog.getByLabel("Work email").fill("sam.okafor@cumulus.example");
	await dialog.getByRole("combobox", { name: "Team" }).click();
	await page.getByRole("option", { name: "SAP portfolio" }).click();
	await dialog.getByRole("button", { name: "Send invite" }).click();

	await expect(dialog).toBeHidden();
	await expect(page.getByText("Invited Sam Okafor")).toBeVisible();
	const row = page.getByRole("row", { name: /Sam Okafor/ });
	await expect(row).toContainText("SAP portfolio");
	await expect(row).toContainText("Invited");
});

test("shows user details, access and edits the profile", async ({ page }, testInfo) => {
	await page.goto("/users");
	await page.getByRole("row", { name: /Leonie Brandt/ }).click();
	await expect(page.getByRole("heading", { level: 1 })).toContainText("Leonie Brandt");
	await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText(
		"Users/Leonie Brandt",
	);

	const access = page.locator("section", {
		has: page.getByRole("heading", { name: "Bundle access" }),
	});
	const own = access.getByRole("link", { name: /AluTech/ });
	await expect(own.getByLabel("confidential: allowed")).toBeVisible();
	const competitor = access.getByRole("link", { name: /Ferrostahl/ });
	await expect(competitor.getByLabel("public: allowed")).toBeVisible();
	await expect(competitor.getByLabel("internal: not allowed")).toBeVisible();
	await expect(competitor.getByLabel("confidential: not allowed")).toBeVisible();
	const rules = page.locator("section", {
		has: page.getByRole("heading", { name: "Matching access rules" }),
	});
	await expect(rules).toContainText("Deny");
	await page.screenshot({ path: testInfo.outputPath("user-detail.png"), fullPage: true });

	await page.getByRole("button", { name: "Edit" }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByRole("combobox", { name: "Status" }).click();
	await page.getByRole("option", { name: "Suspended" }).click();
	await dialog.getByRole("button", { name: "Save changes" }).click();
	await expect(dialog).toBeHidden();
	await expect(page.getByRole("heading", { level: 1 }).locator("..").locator("..")).toContainText(
		"Suspended",
	);
});

test("shows a not-found state for an unknown user", async ({ page }) => {
	await page.goto("/users/u-unknown");
	await expect(page.getByText("Page not found")).toBeVisible();
});
