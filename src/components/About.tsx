import { portfolio } from "@/src/content/portfolio";

export function About() {
  return (
    <section className="aboutSection container" id="about" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">About Nam</p>
        <h2 id="about-title">Creator craft, technical context.</h2>
      </div>
      <p>{portfolio.about}</p>
    </section>
  );
}
