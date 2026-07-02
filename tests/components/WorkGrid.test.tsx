import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkGrid } from "@/src/components/WorkGrid";
import { portfolio } from "@/src/content/portfolio";

describe("WorkGrid", () => {
  it("shows six campaigns first and reveals every supplied campaign", () => {
    render(<WorkGrid campaigns={portfolio.campaigns} />);

    expect(screen.getAllByRole("article")).toHaveLength(6);
    expect(screen.getByRole("link", { name: /Acer campaign.*42M views/i })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: /view all work/i }));
    expect(screen.getAllByRole("article")).toHaveLength(10);
    expect(screen.getByText("250K views")).toBeVisible();
  });
});
