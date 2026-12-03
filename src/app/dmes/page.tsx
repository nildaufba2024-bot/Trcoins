import type { Metadata } from "next";
import { dmes } from "@/lib/catalog";
import { CatalogCard } from "@/components/CatalogCard";
import { SecondaryHeader } from "@/components/SiteHeader";
import { SecondaryFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Catálogo de DMEs", description: "25 fichas de DME preservadas da auditoria. Valores históricos, sujeitos a confirmação." };

export default function DmesPage() {
  return <><SecondaryHeader backHref="/#dmes" /><main className="shell catalog-main" id="conteudo"><p className="eyebrow">VITRINE COMPLETA · GTR DESIGN SUPREMO</p><h1>25 desafios.<br /><em>Uma vitrine.</em></h1><p className="catalog-intro">Todas as fichas preservam o ID e os dados da auditoria. Preços apresentados como histórico de 02/12/2026; consulte disponibilidade e valor vigente antes do pedido.</p><div className="catalog-grid">{dmes.map((dme, index) => <CatalogCard key={dme.id} dme={dme} priority={index === 0} />)}</div></main><SecondaryFooter /></>;
}
