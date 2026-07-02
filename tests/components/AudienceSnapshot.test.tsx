import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AudienceSnapshot } from "@/src/components/AudienceSnapshot";
import { portfolio } from "@/src/content/portfolio";

describe("AudienceSnapshot", () => {
  it("shows only the approved static audience values without a freshness claim", () => {
    render(<AudienceSnapshot audience={portfolio.audience} />);

    const region = screen.getByRole("region", { name: "Audience snapshot" });
    expect(region).toHaveTextContent("85.4%");
    expect(region).toHaveTextContent("56.4%");
    expect(region).toHaveTextContent("43.6%");
    expect(region).toHaveTextContent("United States45%");
    expect(region).toHaveTextContent("Australia21%");
    expect(region).toHaveTextContent("United Kingdom8%");
    expect(region).not.toHaveTextContent(/updated/i);
  });
});
