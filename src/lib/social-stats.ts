export type FollowerCounts = {
  tiktok: number;
  instagram: number;
  updatedAt: string;
  source: "live" | "fallback";
};

const fallbackCount = (value: string | undefined, defaultValue: number) => {
  const count = Number(value);
  return Number.isFinite(count) && count >= 0 ? count : defaultValue;
};

const fallback = (): FollowerCounts => ({
  tiktok: fallbackCount(process.env.TIKTOK_FOLLOWER_FALLBACK, 828_000),
  instagram: fallbackCount(process.env.INSTAGRAM_FOLLOWER_FALLBACK, 60_000),
  updatedAt: new Date().toISOString(),
  source: "fallback",
});

const validCount = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;

export async function getFollowerCounts(
  fetcher: typeof fetch = fetch,
): Promise<FollowerCounts> {
  const tiktokToken = process.env.TIKTOK_ACCESS_TOKEN;
  const instagramToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const instagramUserId = process.env.INSTAGRAM_USER_ID;
  const graphVersion = process.env.META_GRAPH_API_VERSION;

  if (!tiktokToken || !instagramToken || !instagramUserId || !graphVersion) {
    return fallback();
  }

  try {
    const [tiktokResponse, instagramResponse] = await Promise.all([
      fetcher("https://open.tiktokapis.com/v2/user/info/?fields=follower_count", {
        headers: { Authorization: `Bearer ${tiktokToken}` },
        signal: AbortSignal.timeout(5_000),
      }),
      fetcher(
        `https://graph.facebook.com/${graphVersion}/${instagramUserId}` +
          `?fields=followers_count&access_token=${encodeURIComponent(instagramToken)}`,
        { signal: AbortSignal.timeout(5_000) },
      ),
    ]);

    if (!tiktokResponse.ok || !instagramResponse.ok) return fallback();

    const tiktok = await tiktokResponse.json();
    const instagram = await instagramResponse.json();
    const tiktokCount = tiktok?.data?.user?.follower_count;
    const instagramCount = instagram?.followers_count;

    if (!validCount(tiktokCount) || !validCount(instagramCount)) return fallback();

    return {
      tiktok: tiktokCount,
      instagram: instagramCount,
      updatedAt: new Date().toISOString(),
      source: "live",
    };
  } catch {
    return fallback();
  }
}
