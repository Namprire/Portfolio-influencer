"use client";

import Image from "next/image";
import { useState } from "react";
import type { Campaign } from "@/src/content/portfolio";

type WorkGridProps = {
  campaigns: readonly Campaign[];
  initialCount?: number;
};

export function WorkGrid({ campaigns, initialCount = 6 }: WorkGridProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleCampaigns = expanded ? campaigns : campaigns.slice(0, initialCount);

  return (
    <section className="workSection container" id="work" aria-labelledby="work-title">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Selected campaigns</p>
          <h2 id="work-title">Selected work</h2>
        </div>
        <p>
          Historical campaign results across consumer technology, desk setups, and
          smart-home products.
        </p>
      </div>
      <div className="workGrid" id="campaign-grid">
        {visibleCampaigns.map((campaign) => (
          <article className="workCard" key={campaign.slug}>
            <a
              className="workCardLink"
              href={campaign.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${campaign.brand} campaign on ${campaign.platform}, ${campaign.viewsLabel} views`}
            >
              <div className="workImageFrame">
                <Image
                  src={campaign.thumbnail}
                  alt=""
                  width={900}
                  height={1125}
                  sizes="(max-width: 620px) 100vw, (max-width: 980px) 50vw, 33vw"
                />
              </div>
              <div className="workMeta">
                <div>
                  <span className="workPlatform">{campaign.platform}</span>
                  <h3>{campaign.brand}</h3>
                </div>
                <p className="viewCount">{campaign.viewsLabel} views</p>
              </div>
            </a>
          </article>
        ))}
      </div>
      {campaigns.length > initialCount ? (
        <button
          className="button buttonSecondary workToggle"
          type="button"
          aria-expanded={expanded}
          aria-controls="campaign-grid"
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? "Show featured work" : "View all work"}
        </button>
      ) : null}
    </section>
  );
}
