import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFollowerCounts } from "@/src/components/SocialFollowerCounts";

describe("SocialFollowerCounts", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shows stable fallbacks, then replaces them with fresh live counts", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            tiktok: 901234,
            instagram: 65432,
            updatedAt: "2026-07-02T12:00:00.000Z",
            source: "live",
          }),
        ),
      ),
    );

    render(<SocialFollowerCounts />);

    expect(screen.getByText("828K")).toBeVisible();
    expect(screen.getByText("60K")).toBeVisible();

    await waitFor(() => expect(screen.getByText("901.2K")).toBeVisible());
    expect(screen.getByText("65.4K")).toBeVisible();
    expect(screen.getByText(/follower data refreshed/i)).toBeVisible();
  });

  it("keeps fallbacks without a misleading freshness label on failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    render(<SocialFollowerCounts />);

    await waitFor(() => expect(fetch).toHaveBeenCalledOnce());
    expect(screen.getByText("828K")).toBeVisible();
    expect(screen.queryByText(/follower data refreshed/i)).not.toBeInTheDocument();
  });
});
