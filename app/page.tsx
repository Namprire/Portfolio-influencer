import { About } from "@/src/components/About";
import { AudienceSnapshot } from "@/src/components/AudienceSnapshot";
import { BrandGrid } from "@/src/components/BrandGrid";
import { ContactCTA } from "@/src/components/ContactCTA";
import { Hero } from "@/src/components/Hero";
import { Navigation } from "@/src/components/Navigation";
import { ProofStrip } from "@/src/components/ProofStrip";
import { Services } from "@/src/components/Services";
import { Testimonials } from "@/src/components/Testimonials";
import { WorkGrid } from "@/src/components/WorkGrid";
import { portfolio } from "@/src/content/portfolio";

export default function PortfolioPage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Hero />
        <WorkGrid campaigns={portfolio.campaigns} />
        <ProofStrip />
        <BrandGrid brands={portfolio.brands} />
        <AudienceSnapshot audience={portfolio.audience} />
        <Services services={portfolio.services} />
        <About />
        <Testimonials testimonials={portfolio.testimonials} />
        <ContactCTA />
      </main>
    </>
  );
}
