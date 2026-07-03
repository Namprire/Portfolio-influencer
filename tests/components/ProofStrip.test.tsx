import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProofStrip } from "@/src/components/ProofStrip";

describe("ProofStrip", () => {
  it("shows live follower slots and defensible static proof", () => {
    render(<ProofStrip />);

    expect(screen.getByText("TikTok followers")).toBeVisible();
    expect(screen.getByText("Instagram followers")).toBeVisible();
    expect(screen.getByText("71M+")).toBeVisible();
    expect(screen.getByText("100+")).toBeVisible();
    expect(screen.getByText("Brand campaigns")).toBeVisible();
    expect(screen.queryByText("Audience aged 18–34")).not.toBeInTheDocument();
  });
});
