import { expect, test } from "../playwright-fixture";

test.describe("site navigation", () => {
  test("opens a service page from the Services menu", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Services" }).click();
    const panel = page.getByRole("region", { name: "Services" });
    const link = panel.locator('a[href^="/services/"]').first();
    const title = (await link.locator("span").first().textContent())?.trim() ?? "";
    await link.click();

    await expect(page).toHaveURL(/\/services\/[a-z-]+$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  });

  test("opens a project from the work index", async ({ page }) => {
    await page.goto("/work");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/built and shipped/i);
    await page.locator('main a[href^="/work/"]').first().click();

    await expect(page).toHaveURL(/\/work\/[a-z-]+$/);
    await expect(page.getByRole("heading", { level: 1 })).not.toHaveText(/built and shipped/i);
  });

  test("leads the call to action to the contact form", async ({ page }) => {
    await page.goto("/work");

    await page.getByTestId("nav-contact").click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByTestId("contact-submit")).toBeVisible();
  });

  test("renders 404 for an unknown service", async ({ page }) => {
    await page.goto("/services/not-a-service");

    await expect(page.getByText("404")).toBeVisible();
  });
});
