import { ContactCTA } from "@/src/components/ContactCTA";
import { Hero } from "@/src/components/Hero";
import { Navigation } from "@/src/components/Navigation";

export default function PortfolioPage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Hero />
        <ContactCTA />
      </main>
    </>
  );
}
