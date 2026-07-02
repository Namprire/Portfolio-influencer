import Image from "next/image";
import { portfolio } from "@/src/content/portfolio";
import { buildCollaborationMailto } from "@/src/lib/mailto";

export function Hero() {
  const mailto = buildCollaborationMailto(portfolio.email);

  return (
    <section className="hero container" id="top" aria-labelledby="hero-title">
      <div className="heroCopy">
        <p className="availability">
          <span aria-hidden="true" />
          Open to selected collaborations
        </p>
        <h1 id="hero-title" aria-label={portfolio.hero.title}>
          Tech creator
          <br />
          <span>for brands</span>
          <br />
          worth watching
        </h1>
        <p className="heroDescription">{portfolio.hero.description}</p>
        <div className="heroActions">
          <a className="button buttonPrimary" href={mailto}>
            Request Rate Card
          </a>
          <a className="button buttonSecondary" href="#work">
            View my work
          </a>
        </div>
      </div>
      <div className="heroArtwork">
        <Image
          src="/work/xiaomi-4-9m.webp"
          alt="Xiaomi campaign by Nam Pham"
          width={900}
          height={1125}
          priority
          sizes="(max-width: 760px) 100vw, 42vw"
        />
        <div className="heroMetric">
          <strong>71M+</strong>
          <span>views across selected work</span>
        </div>
      </div>
    </section>
  );
}
