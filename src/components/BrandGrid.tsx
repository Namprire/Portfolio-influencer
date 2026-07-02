import type { Brand } from "@/src/content/portfolio";

export function BrandGrid({ brands }: { brands: readonly Brand[] }) {
  return (
    <section className="brandSection" aria-labelledby="brands-title">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Trusted experience</p>
            <h2 id="brands-title">Selected Brand Experience</h2>
          </div>
          <p>
            Creator collaborations and relevant technology-marketing experience across
            hardware, software, smart home, and AI.
          </p>
        </div>
        <ul className="brandGrid" aria-label="Brand experience">
          {brands.map((brand) => (
            <li key={brand.name}>
              <span>{brand.name}</span>
            </li>
          ))}
        </ul>
        <p className="brandNote">
          Bosch and Audi reflect in-house experience creating technology marketing
          content, not sponsored creator endorsements.
        </p>
      </div>
    </section>
  );
}
