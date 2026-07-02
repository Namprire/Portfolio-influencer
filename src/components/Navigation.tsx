import { portfolio } from "@/src/content/portfolio";
import { buildCollaborationMailto } from "@/src/lib/mailto";

export function Navigation() {
  const mailto = buildCollaborationMailto(portfolio.email);

  return (
    <>
      <a className="skipLink" href="#main-content">
        Skip to content
      </a>
      <header className="siteHeader">
        <nav className="navigation container" aria-label="Primary navigation">
          <a className="wordmark" href="#top" aria-label="Nam Pham, back to top">
            NAM<span>.</span>PHAM
          </a>
          <div className="navigationLinks">
            <a href="#work">Work</a>
            <a href="#audience">Audience</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </div>
          <div className="navigationActions">
            <a
              className="socialLink"
              href={portfolio.socials.tiktok}
              target="_blank"
              rel="noreferrer"
            >
              TikTok
            </a>
            <a
              className="socialLink"
              href={portfolio.socials.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a className="button buttonPrimary buttonCompact" href={mailto}>
              Let&apos;s collaborate ↗
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
