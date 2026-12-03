import Link from "next/link";
import type { Dme } from "@/lib/catalog";
import { DmeArtwork } from "./DmeArtwork";

export function CatalogCard({ dme, priority = false }: { dme: Dme; priority?: boolean }) {
  return <article className={`catalog-card${dme.local_image.endsWith(".png") ? " catalog-card-badge" : ""}`} id={dme.id}>
    <div className="catalog-art"><DmeArtwork dme={dme} priority={priority} /></div>
    <div className="catalog-copy"><span>DME · EA FC 27</span><h2>{dme.name}</h2><p>Recompensa: {dme.reward}</p><div className="catalog-prices"><div><small>PS / XBOX · HIST.</small><strong>{dme.prices["PS / XBOX"]}</strong></div><div><small>PC · HIST.</small><strong>{dme.prices.PC}</strong></div></div><Link href={`/dmes/${dme.id}`} aria-label={`Ver detalhes de ${dme.name} e consultar o DME`}><svg className="catalog-cta-crown" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 10 10 16 16 5 22 16 29 10 26 25H6L3 10ZM7 28h18" /></svg><span>GARANTA SEU DME</span><span aria-hidden="true">→</span></Link></div>
  </article>;
}
