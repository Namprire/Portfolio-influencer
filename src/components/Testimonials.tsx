import type { Testimonial } from "@/src/content/portfolio";

type TestimonialsProps = {
  testimonials: readonly Testimonial[];
};

export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section
      className="testimonialsSection pageShell"
      aria-labelledby="testimonials-title"
    >
      <header className="sectionHeader">
        <div>
          <p className="eyebrow">Partner feedback</p>
          <h2 id="testimonials-title">Built to be good to work with.</h2>
        </div>
      </header>

      <div className="testimonialsGrid">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.brand}>
            <blockquote>
              <p>“{testimonial.quote}”</p>
            </blockquote>
            <figcaption>{testimonial.brand}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
