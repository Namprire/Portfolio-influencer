import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "@/src/components/About";

describe("About", () => {
  it("states Nam's technical and in-house experience without endorsement language", () => {
    render(<About />);

    expect(screen.getByText(/CERN/i)).toBeVisible();
    expect(screen.getByText(/in-house experience.*Bosch and Audi/i)).toBeVisible();
    expect(screen.queryByText(/endorsed by/i)).not.toBeInTheDocument();
  });
});
