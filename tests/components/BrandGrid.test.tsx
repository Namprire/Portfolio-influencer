import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandGrid } from "@/src/components/BrandGrid";
import { portfolio } from "@/src/content/portfolio";

describe("BrandGrid", () => {
  it("renders every confirmed brand as a logo image", () => {
    render(<BrandGrid brands={portfolio.brands} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(27);
    expect(screen.getAllByRole("img")).toHaveLength(27);
    expect(screen.getByRole("img", { name: "Acer" })).toBeVisible();
    expect(screen.getByRole("img", { name: "Quntis" })).toBeVisible();
    expect(screen.getByText(/Bosch and Audi reflect in-house experience/i)).toBeVisible();
  });
});
