"use client";

import { useEffect, useState } from "react";

import type { FollowerCounts } from "@/src/lib/social-stats";

const initialCounts: FollowerCounts = {
  tiktok: 828_000,
  instagram: 60_000,
  updatedAt: "",
  source: "fallback",
};

const compactNumber = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function SocialFollowerCounts() {
  const [counts, setCounts] = useState(initialCounts);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/social-stats", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Follower data unavailable");
        return response.json() as Promise<FollowerCounts>;
      })
      .then(setCounts)
      .catch(() => undefined);

    return () => controller.abort();
  }, []);

  return (
    <div className="followerStatsGroup">
      <dl className="followerStats" aria-label="Social following">
        <div>
          <dt>TikTok followers</dt>
          <dd>{compactNumber.format(counts.tiktok)}</dd>
        </div>
        <div>
          <dt>Instagram followers</dt>
          <dd>{compactNumber.format(counts.instagram)}</dd>
        </div>
      </dl>
      <p className="followerFreshness" aria-live="polite">
        {counts.source === "live" && (
          <>
          Follower data refreshed{" "}
          <time dateTime={counts.updatedAt}>
            {new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
              new Date(counts.updatedAt),
            )}
          </time>
          </>
        )}
      </p>
    </div>
  );
}
