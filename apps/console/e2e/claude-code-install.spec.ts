import { expect, test } from "@playwright/test";

test("offers the Claude Code launch link and terminal fallback", async ({ page }, testInfo) => {
	// HTTP mode redirects unauthenticated visitors to the public sign-in screen.
	await page.goto("/");
	if (process.env["VITE_PLATFORM_URL"]) await expect(page).toHaveURL(/\/login/);
	const trigger = page.getByRole("button", { name: "Install in Claude Code" });
	await trigger.click();

	const dialog = page.getByRole("dialog", { name: "Install OpenCap" });
	const link = dialog.getByRole("link", { name: "Open in Claude Code" });
	await expect(link).toBeVisible();

	const url = new URL((await link.getAttribute("href")) ?? "");
	expect(url.protocol).toBe("claude-cli:");
	expect(url.hostname).toBe("open");
	const command = await dialog.getByText(/^claude plugin install /).innerText();
	expect(command).toBe(
		"claude plugin install opencap --marketplace https://github.com/DenizGazitepe/opencap-hackathon.git",
	);
	expect(url.searchParams.get("q")).toContain(command);
	await expect(dialog.getByText("/plugin configure opencap@opencap-hackathon")).toBeVisible();
	await expect(dialog.getByText(/paste it into the masked field/)).toBeVisible();
	await page.screenshot({
		path: testInfo.outputPath("claude-code-install.png"),
		animations: "disabled",
	});

	await page.keyboard.press("Escape");
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();
});
