import { expect, test } from "@playwright/test";

import { portfolio } from "@/src/content/portfolio";

test("brand visitor can inspect proof and open a proposal email", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("42M views")).toBeVisible();
  await page.getByRole("button", { name: /view all work/i }).click();
  await expect(page.getByText("250K views")).toBeVisible();

  const cta = page.getByRole("link", { name: /request rate card/i }).last();
  await expect(cta).toHaveAttribute("href", /^mailto:nam2002\.NN@gmail\.com/);
  await expect(cta).toHaveAttribute(
    "href",
    /Collaboration%20proposal%20for%20Nam%20Pham/,
  );
});

test("static demographics have no misleading updated date", async ({ page }) => {
  await page.goto("/");
  const audience = page.getByRole("region", { name: /audience snapshot/i });
  await expect(audience).toContainText("85.4%");
  await expect(audience).not.toContainText(/updated/i);
});

test("responsive layouts stay within the viewport", async ({ page }) => {
  await page.goto("/");

  for (const width of [375, 768, 1280, 1536]) {
    await page.setViewportSize({ width, height: 900 });

    const widths = await page.evaluate(() => ({
      client: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
    }));

    expect(widths.scroll).toBeLessThanOrEqual(widths.client);
  }
});

test("campaign and social links match the maintained content source", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /view all work/i }).click();

  const campaignHrefs = await page
    .locator("#campaign-grid a")
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));

  expect(campaignHrefs).toEqual(portfolio.campaigns.map((campaign) => campaign.href));
  await expect
    .poll(() =>
      page
        .locator("#campaign-grid img")
        .evaluateAll((images) =>
          images
            .filter(
              (image) =>
                !(image as HTMLImageElement).complete ||
                (image as HTMLImageElement).naturalWidth === 0,
            )
            .map((image) => (image as HTMLImageElement).src),
        ),
    )
    .toEqual([]);
  await expect(page.locator(`a[href="${portfolio.socials.tiktok}"]`)).toHaveCount(2);
  await expect(page.locator(`a[href="${portfolio.socials.instagram}"]`)).toHaveCount(
    2,
  );
});

test("keyboard focus remains visible throughout the page", async ({ page }) => {
  await page.goto("/");
  const focusableCount = await page.locator("a[href]:visible, button:visible").count();

  for (let index = 0; index < focusableCount; index += 1) {
    await page.keyboard.press("Tab");
    const focusStyle = await page.evaluate(() => {
      const active = document.activeElement;
      if (!(active instanceof HTMLElement)) return null;
      const style = getComputedStyle(active);
      return {
        outlineWidth: Number.parseFloat(style.outlineWidth),
        boxShadow: style.boxShadow,
      };
    });

    expect(focusStyle).not.toBeNull();
    expect(
      (focusStyle?.outlineWidth ?? 0) >= 2 || focusStyle?.boxShadow !== "none",
    ).toBe(true);
  }
});

test("reduced motion disables campaign image movement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const campaign = page.locator(".workCardLink").first();
  await campaign.hover();
  await expect(campaign.locator("img")).toHaveCSS("transform", "none");
});

test("brand experience appears before selected work", async ({ page }) => {
  await page.goto("/");

  const positions = await page.evaluate(() => ({
    brands: document.querySelector(".brandSection")?.getBoundingClientRect().top,
    work: document.querySelector(".workSection")?.getBoundingClientRect().top,
  }));

  expect(positions.brands).toBeLessThan(positions.work);
});

test("proof labels sit below their numbers", async ({ page }) => {
  await page.goto("/");

  for (const cell of await page.locator(".proofCell").all()) {
    const positions = await cell.locator("strong, span").evaluateAll((elements) =>
      elements.map((element) => element.getBoundingClientRect().top),
    );
    expect(positions[0]).toBeLessThan(positions[1]);
  }
});
