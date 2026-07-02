import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactCTA } from "@/src/components/ContactCTA";

describe("ContactCTA", () => {
  it("keeps the collaboration email and social links visible", () => {
    render(<ContactCTA />);

    expect(
      screen.getByRole("heading", { name: "Let's make something worth watching" }),
    ).toBeVisible();
    expect(screen.getByRole("link", { name: "Request Rate Card" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:nam2002\.NN@gmail\.com/),
    );
    expect(screen.getByRole("link", { name: "nam2002.NN@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:nam2002.NN@gmail.com",
    );
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      expect.stringContaining("instagram.com"),
    );
  });
});
