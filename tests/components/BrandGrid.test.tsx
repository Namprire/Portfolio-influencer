import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandGrid } from "@/src/components/BrandGrid";
import { portfolio } from "@/src/content/portfolio";

describe("BrandGrid", () => {
  it("shows every confirmed brand and labels in-house experience accurately", () => {
    render(<BrandGrid brands={portfolio.brands} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(27);
    expect(screen.getByText("Acer")).toBeVisible();
    expect(screen.getByText("Quntis")).toBeVisible();
    expect(screen.getByText(/Bosch and Audi reflect in-house experience/i)).toBeVisible();
  });
});
