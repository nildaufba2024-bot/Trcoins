import type { Metadata } from "next";
import { dmes } from "@/lib/catalog";
import { DmeCatalog } from "@/components/DmeCatalog";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Catálogo de DMEs", description: "25 fichas de DME com imagens originais. Valores históricos, sujeitos a confirmação." };

export default function DmesPage() {
  return <><SiteHeader compact /><main className="catalog-main app-category-page" id="conteudo"><div className="catalog-hero"><div className="shell catalog-hero-inner"><div><p className="eyebrow">EA FC 27 · DMEs</p><h1>Encontre seu <em>DME.</em></h1><p className="catalog-intro">Confira os desafios de montagem de elenco e recompensas do EA FC 27. Valores históricos; confirme disponibilidade e preço vigente.</p></div><picture className="catalog-crest" aria-hidden="true"><source type="image/avif" srcSet="/assets/tr-visual-v2/dme-crest-384.avif 1x, /assets/tr-visual-v2/dme-crest-768.avif 2x" /><img src="/assets/tr-visual-v2/dme-crest-384.webp" srcSet="/assets/tr-visual-v2/dme-crest-384.webp 1x, /assets/tr-visual-v2/dme-crest-768.webp 2x" alt="" width="384" height="351" fetchPriority="high" /></picture></div></div><div className="shell catalog-content"><DmeCatalog items={dmes} /></div></main></>;
}
