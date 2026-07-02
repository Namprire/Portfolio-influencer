import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Navigation } from "@/src/components/Navigation";

describe("Navigation", () => {
  it("offers a skip link, section links, socials, and the rate-card enquiry", () => {
    render(<Navigation />);

    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(screen.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("href", "#work");
    expect(screen.getByRole("link", { name: "TikTok" })).toHaveAttribute(
      "href",
      expect.stringContaining("tiktok.com"),
    );
    expect(screen.getByRole("link", { name: /let's collaborate/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:nam2002\.NN@gmail\.com/),
    );
  });
});
