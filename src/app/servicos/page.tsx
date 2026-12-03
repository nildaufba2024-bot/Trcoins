import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { ServicesSection } from "@/components/HomeSections";

export const metadata: Metadata = { title: "Serviços", description: "Partidas, desafios e montagem de DME. Consulte orçamento e disponibilidade." };

export default function ServicosPage() {
  return <><SiteHeader ribbonText="⚡ TR COINS · EA FC 27 · SERVIÇOS ESPECIALIZADOS" /><main className="app-category-page services-page" id="conteudo"><div className="shell app-page-heading"><p className="eyebrow">SERVIÇOS · EA FC 27</p><h1>Seu próximo <em>objetivo.</em></h1></div><ServicesSection /></main></>;
}
