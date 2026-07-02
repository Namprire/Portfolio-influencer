import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Services } from "@/src/components/Services";
import { portfolio } from "@/src/content/portfolio";

describe("Services", () => {
  it("renders exactly the three approved offers without public pricing", () => {
    const { container } = render(<Services services={portfolio.services} />);

    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.getByText("Sponsored Content")).toBeVisible();
    expect(screen.getByText("UGC for Paid & Organic Use")).toBeVisible();
    expect(screen.getByText("Creative Concepts for Tech & AI Brands")).toBeVisible();
    expect(container).not.toHaveTextContent(/€|\$[0-9]|starting price|package price/i);
  });
});
