import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Testimonials } from "@/src/components/Testimonials";
import { portfolio } from "@/src/content/portfolio";

describe("Testimonials", () => {
  it("renders exactly the two source-verified testimonials", () => {
    const { container } = render(
      <Testimonials testimonials={portfolio.testimonials} />,
    );

    expect(container.querySelectorAll("blockquote")).toHaveLength(2);
    expect(screen.getByText("ROKR / Robotime")).toBeVisible();
    expect(screen.getByText("Quntis")).toBeVisible();
    expect(screen.getByText("Product collaboration · 2026")).toBeVisible();
    expect(screen.getByText("Lighting campaign · 2026")).toBeVisible();
    expect(container).not.toHaveTextContent(/Michelle|Joanna/i);
  });
});
