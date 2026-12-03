import type { Metadata } from "next";
import { dmes } from "@/lib/catalog";
import { DmeCatalog } from "@/components/DmeCatalog";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Catálogo de DMEs", description: "25 fichas de DME preservadas da auditoria. Valores históricos, sujeitos a confirmação." };

export default function DmesPage() {
  return <><SiteHeader /><main className="shell catalog-main app-category-page" id="conteudo"><p className="eyebrow">DMEs · EA FC 27</p><h1>Encontre seu <em>DME.</em></h1><p className="catalog-intro">25 fichas com recompensas e imagens originais. Valores históricos; confirme disponibilidade e preço vigente.</p><DmeCatalog items={dmes} /></main></>;
}
