import { expect, test } from "../playwright-fixture";

test.describe("careers routes", () => {
  test("lists open roles and filters them", async ({ page }) => {
    await page.goto("/careers");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/build real products/i);

    const rows = page.locator("table tbody tr");
    const total = await rows.count();
    expect(total).toBeGreaterThan(1);

    await page.getByLabel("Team").selectOption("Web3");
    await expect(rows).not.toHaveCount(total);
    // The role title is a `th`, so the first `td` in each row is its team.
    const teams = await page.locator("table tbody tr td:first-of-type").allTextContents();
    expect(teams.length).toBeGreaterThan(0);
    expect(teams.every((team) => team === "Web3")).toBe(true);

    await page.getByLabel("Team").selectOption("all");
    await page.getByLabel("Search roles").fill("kubernetes");
    await expect(rows).toHaveCount(1);
  });

  test("opens a role and shows its application form", async ({ page }) => {
    await page.goto("/careers");

    // Match on href rather than the title, which is placeholder copy.
    const firstRole = page.locator('table a[href^="/careers/"]').first();
    const title = (await firstRole.textContent())?.trim() ?? "";
    await firstRole.click();

    await expect(page).toHaveURL(/\/careers\/[a-z-]+$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.getByRole("button", { name: /submit application/i })).toBeVisible();
  });

  test("renders 404 for an unknown role", async ({ page }) => {
    await page.goto("/careers/not-a-real-role");

    await expect(page.getByText("404")).toBeVisible();
  });
});
