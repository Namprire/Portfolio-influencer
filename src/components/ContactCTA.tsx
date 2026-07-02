import { portfolio } from "@/src/content/portfolio";
import { buildCollaborationMailto } from "@/src/lib/mailto";

export function ContactCTA() {
  const mailto = buildCollaborationMailto(portfolio.email);

  return (
    <section className="contactSection" aria-labelledby="contact-title">
      <div className="contactInner container">
        <p className="eyebrow">Start a conversation</p>
        <h2 id="contact-title">Ready to collaborate?</h2>
        <p>
          Share your product, campaign goal, timeline, and usage needs. I’ll reply with
          availability and the relevant rate card.
        </p>
        <a className="button buttonPrimary" href={mailto}>
          Request Rate Card
        </a>
        <div className="contactLinks" aria-label="Contact links">
          <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
          <a href={portfolio.socials.tiktok} target="_blank" rel="noreferrer">
            TikTok
          </a>
          <a href={portfolio.socials.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
