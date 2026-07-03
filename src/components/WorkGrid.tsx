"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Campaign } from "@/src/content/portfolio";

type WorkGridProps = {
  campaigns: readonly Campaign[];
  initialCount?: number;
};

export function WorkGrid({ campaigns, initialCount = 6 }: WorkGridProps) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<Campaign | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleCampaigns = expanded ? campaigns : campaigns.slice(0, initialCount);

  useEffect(() => {
    if (!selected || !dialogRef.current) return;
    const dialog = dialogRef.current;

    if (dialog.open) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }, [selected]);

  const closePreview = () => {
    if (typeof dialogRef.current?.close === "function") dialogRef.current.close();
    setSelected(null);
  };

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
                {campaign.thumbnail ? (
                  <Image
                    src={campaign.thumbnail}
                    alt=""
                    width={900}
                    height={1125}
                    loading="eager"
                    unoptimized
                    sizes="(max-width: 620px) 50vw, (max-width: 980px) 50vw, 25vw"
                  />
                ) : (
                  <div className="workFallback">
                    <strong>{campaign.brand}</strong>
                    <span>{campaign.platform}</span>
                  </div>
                )}
              </div>
              <div className="workMeta">
                <div>
                  <span className="workPlatform">{campaign.platform}</span>
                  <h3>{campaign.title}</h3>
                  <p className="workBrand">{campaign.brand}</p>
                </div>
                <p className="viewCount">{campaign.viewsLabel} views</p>
              </div>
            </a>
            <button
              className="previewButton"
              type="button"
              aria-label={`Preview ${campaign.title}`}
              onClick={() => setSelected(campaign)}
            >
              View case
            </button>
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

      {selected ? (
        <dialog
          ref={dialogRef}
          className="previewDialog"
          aria-labelledby="preview-title"
          onCancel={(event) => {
            event.preventDefault();
            closePreview();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreview();
          }}
        >
          <div className="previewPanel">
            <div className="previewHeader">
              <div>
                <p className="eyebrow">{selected.platform} preview</p>
                <h2 id="preview-title">{selected.title}</h2>
              </div>
              <button type="button" onClick={closePreview} aria-label="Close preview">
                ×
              </button>
            </div>
            <div className="previewFrame">
              <iframe
                src={selected.href}
                title={`${selected.title} social post preview`}
                loading="lazy"
                allowFullScreen
              />
            </div>
            <a
              className="button buttonPrimary"
              href={selected.href}
              target="_blank"
              rel="noreferrer"
            >
              Open on {selected.platform}
            </a>
          </div>
        </dialog>
      ) : null}
    </section>
  );
}
