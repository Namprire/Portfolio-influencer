import { describe, expect, it } from "vitest";
import { portfolio } from "@/src/content/portfolio";

describe("portfolio content", () => {
  it("keeps campaigns ordered by configured views", () => {
    expect(portfolio.campaigns.map((item) => item.views)).toEqual(
      [...portfolio.campaigns.map((item) => item.views)].sort((a, b) => b - a),
    );
  });

  it("preserves the supplied campaign view labels", () => {
    expect(portfolio.campaigns.map(({ brand, viewsLabel }) => [brand, viewsLabel])).toEqual([
      ["Acer", "42M"],
      ["Acer", "12.2M"],
      ["Xiaomi", "4.9M"],
      ["Vividstorm", "4.1M"],
      ["OBSBOT", "2.6M"],
      ["JMGO", "1.8M"],
      ["Gigabyte", "1.2M"],
      ["Govee", "1.1M"],
      ["Narwal", "1M"],
      ["JMGO", "250K"],
    ]);
  });

  it("contains no public pricing fields", () => {
    expect(JSON.stringify(portfolio).toLowerCase()).not.toMatch(
      /starting price|package price|€|\$[0-9]/,
    );
  });

  it("uses image assets for every brand logo", () => {
    expect(portfolio.brands).toHaveLength(27);
    for (const brand of portfolio.brands) {
      expect(brand.logo).toMatch(/^\/brands\/.+\.(svg|png)$/);
    }
  });

  it("includes project titles and testimonial metadata", () => {
    expect(portfolio.campaigns.every((campaign) => campaign.title.length > 0)).toBe(true);
    expect(portfolio.campaigns[0].thumbnail).toBe("/work/acer-42m-fake-window.webp");
    expect(portfolio.testimonials).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ project: "Product collaboration", year: "2026" }),
        expect.objectContaining({ project: "Lighting campaign", year: "2026" }),
      ]),
    );
    expect(portfolio.testimonials.every(({ year }) => year === "2026")).toBe(true);
    expect(portfolio.testimonials.some(({ quote }) => quote.includes("2023"))).toBe(false);
  });

  it("uses a thumbnail for every campaign", () => {
    expect(portfolio.campaigns.every((campaign) => Boolean(campaign.thumbnail))).toBe(true);
    expect(
      portfolio.campaigns
        .filter(({ slug }) => ["acer-12-2m", "narwal-1m", "jmgo-250k"].includes(slug))
        .map(({ thumbnail }) => thumbnail),
    ).toEqual([
      "/work/acer-12-2m.jpg",
      "/work/narwal-1m.jpg",
      "/work/jmgo-250k.jpg",
    ]);
  });
});
