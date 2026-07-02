import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "@/src/components/Hero";

describe("Hero", () => {
  it("presents Nam's positioning, social proof, and enquiry path", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Creator-led stories that make technology worth trying.",
    );
    expect(screen.getByAltText("Nam Pham technology creator wordmark")).toBeVisible();
    expect(screen.getByText("828K")).toBeVisible();
    expect(screen.getByText("60K")).toBeVisible();
    expect(screen.getByRole("link", { name: "Request Rate Card" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:nam2002\.NN@gmail\.com/),
    );
  });
});
