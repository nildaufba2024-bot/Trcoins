import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Simulator } from "@/components/Simulator";
import { Hero, ProofStrip, ServicesSection, DmeSpotlight, ProcessSection, CredibilitySection, FaqSection, ContactBanner } from "@/components/HomeSections";

export default function HomePage() {
  return <><link rel="preload" as="image" href="/assets/gtr/hero/hero-mobile-720.avif" media="(max-width: 650px)" fetchPriority="high" /><link rel="preload" as="image" href="/assets/gtr/hero/hero-desktop-1440.avif" media="(min-width: 651px)" fetchPriority="high" /><SiteHeader /><main id="conteudo"><div id="top" /><section className="shell abovefold" aria-label="Comprar coins"><Hero /><Simulator /></section><ProofStrip /><ServicesSection /><DmeSpotlight /><ProcessSection /><CredibilitySection /><FaqSection /><ContactBanner /></main><SiteFooter /></>;
}
