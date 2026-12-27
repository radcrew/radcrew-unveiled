import { expect, test } from "../playwright-fixture";

test.describe("estimator", () => {
  test("walks the questions to a brief that lists the answers", async ({ page }) => {
    await page.goto("/estimate");

    const next = page.getByRole("button", { name: /^(Next|Skip)$/ });
    await expect(next).toBeDisabled();
    await page.getByRole("button", { name: /^Web platforms/ }).click();
    await next.click();

    await expect(page.getByRole("heading", { level: 2 })).toHaveText("Where is the product today?");
    await page.getByRole("button", { name: /^An idea/ }).click();
    await next.click();

    await page.getByRole("button", { name: /^Web$/ }).click();
    await page.getByRole("button", { name: /^iOS$/ }).click();
    await next.click();
    await expect(next).toHaveText(/Skip/);
    await next.click();
    await page.getByRole("button", { name: /^Just exploring/ }).click();
    await next.click();

    await expect(page.getByRole("heading", { level: 2 })).toHaveText("Your brief");
    await expect(page.getByText("Web, iOS")).toBeVisible();
    await expect(page.getByText("Fixed-scope project")).toBeVisible();

    await page.getByRole("button", { name: /^Change.*Where should it run/ }).click();
    await expect(page.getByRole("heading", { level: 2 })).toHaveText("Where should it run?");
    await expect(page.getByRole("button", { name: /^iOS$/ })).toHaveAttribute("aria-pressed", "true");
  });

  test("is reachable from the contact page", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("main").getByRole("link", { name: /Get an estimate/ }).click();
    await expect(page).toHaveURL(/\/estimate$/);
  });
});
