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
});
