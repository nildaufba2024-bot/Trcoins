import { SiteHeader } from "@/components/SiteHeader";
import { Simulator } from "@/components/Simulator";
import { Hero } from "@/components/HomeSections";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function HomePage() {
  return <><link rel="preload" as="image" href="/assets/gtr/hero/hero-desktop-960.avif" media="(max-width: 650px)" fetchPriority="high" /><link rel="preload" as="image" href="/assets/gtr/hero/hero-desktop-1440.avif" media="(min-width: 651px)" fetchPriority="high" /><SiteHeader home /><main id="conteudo" className="app-home"><section className="shell abovefold" aria-label="Comprar coins"><Hero /><Simulator /></section><nav className="shell app-shortcuts" aria-label="Acesso rápido"><Link href="/dmes"><Icon name="i-card" /><span>Ver DMEs</span></Link><Link href="/servicos"><Icon name="i-trophy" /><span>Serviços</span></Link></nav></main></>;
}
