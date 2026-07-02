import type { Service } from "@/src/content/portfolio";

export function Services({ services }: { services: readonly Service[] }) {
  return (
    <section className="servicesSection" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Ways to work together</p>
            <h2 id="services-title">Built around the brief.</h2>
          </div>
          <p>Scope, licensing, usage, exclusivity, revisions, and rates are handled through enquiry.</p>
        </div>
        <div className="servicesGrid">
          {services.map((service, index) => (
            <article key={service.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
