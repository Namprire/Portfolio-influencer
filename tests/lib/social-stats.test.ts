import { afterEach, describe, expect, it, vi } from "vitest";

import { getFollowerCounts } from "@/src/lib/social-stats";

describe("getFollowerCounts", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("normalizes successful platform responses", async () => {
    vi.stubEnv("TIKTOK_ACCESS_TOKEN", "tiktok-token");
    vi.stubEnv("INSTAGRAM_ACCESS_TOKEN", "instagram-token");
    vi.stubEnv("INSTAGRAM_USER_ID", "123");
    vi.stubEnv("META_GRAPH_API_VERSION", "v26.0");

    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: { user: { follower_count: 901234 } } })),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ followers_count: 65432 })),
      );

    const result = await getFollowerCounts(fetcher);

    expect(result).toMatchObject({
      tiktok: 901234,
      instagram: 65432,
      source: "live",
    });
  });

  it("returns configured fallbacks when a platform request fails", async () => {
    vi.stubEnv("TIKTOK_ACCESS_TOKEN", "tiktok-token");
    vi.stubEnv("INSTAGRAM_ACCESS_TOKEN", "instagram-token");
    vi.stubEnv("INSTAGRAM_USER_ID", "123");
    vi.stubEnv("META_GRAPH_API_VERSION", "v26.0");
    vi.stubEnv("TIKTOK_FOLLOWER_FALLBACK", "828000");
    vi.stubEnv("INSTAGRAM_FOLLOWER_FALLBACK", "60000");

    const fetcher = vi.fn().mockRejectedValue(new Error("network unavailable"));
    const result = await getFollowerCounts(fetcher);

    expect(result).toMatchObject({
      tiktok: 828000,
      instagram: 60000,
      source: "fallback",
    });
  });
});
