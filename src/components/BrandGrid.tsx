import type { Brand } from "@/src/content/portfolio";

export function BrandGrid({ brands }: { brands: readonly Brand[] }) {
  const repeatedBrands = [...brands, ...brands];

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
      </div>
      <div className="brandMarquee">
        <ul className="brandTrack" aria-label="Brand experience">
          {repeatedBrands.map((brand, index) => (
            <li key={`${brand.name}-${index}`} aria-hidden={index >= brands.length}>
              {brand.name}
            </li>
          ))}
        </ul>
      </div>
      <div className="container">
      </div>
    </section>
  );
}
