import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandGrid } from "@/src/components/BrandGrid";
import { portfolio } from "@/src/content/portfolio";

describe("BrandGrid", () => {
  it("renders every confirmed brand as a consistent text wordmark", () => {
    render(<BrandGrid brands={portfolio.brands} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(27);
    expect(screen.queryAllByRole("img")).toHaveLength(0);
    expect(screen.getAllByText("Acer")).toHaveLength(2);
    expect(screen.getAllByText("Quntis")).toHaveLength(2);
    expect(screen.getByText(/Bosch and Audi reflect in-house experience/i)).toBeVisible();
  });
});
