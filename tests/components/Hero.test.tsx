import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "@/src/components/Hero";

describe("Hero", () => {
  it("presents Nam's positioning, real campaign artwork, and enquiry path", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Tech creator for brands worth watching",
    );
    expect(screen.getByAltText("Xiaomi campaign by Nam Pham")).toBeVisible();
    expect(screen.getByRole("link", { name: "Request Rate Card" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:nam2002\.NN@gmail\.com/),
    );
  });
});
