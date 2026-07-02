import Image from "next/image";
import { portfolio } from "@/src/content/portfolio";
import { buildCollaborationMailto } from "@/src/lib/mailto";
import { SocialFollowerCounts } from "@/src/components/SocialFollowerCounts";

export function Hero() {
  const mailto = buildCollaborationMailto(portfolio.email);

  return (
    <section className="hero container" id="top" aria-labelledby="hero-title">
      <div className="heroCopy">
        <p className="eyebrow">{portfolio.hero.eyebrow}</p>
        <h1 id="hero-title">{portfolio.hero.title}</h1>
        <p className="heroDescription">{portfolio.hero.description}</p>
        <div className="heroActions">
          <a className="button buttonPrimary" href={mailto}>
            Request Rate Card
          </a>
          <a className="button buttonSecondary" href="#work">
            See selected work
          </a>
        </div>
        <SocialFollowerCounts />
      </div>
      <div className="heroArtwork">
        <Image
          src="/portraits/nam-hero.webp"
          alt="Nam Pham technology creator wordmark"
          width={1200}
          height={1500}
          priority
          sizes="(max-width: 760px) 100vw, 42vw"
        />
      </div>
    </section>
  );
}
