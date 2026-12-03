import Link from "next/link";
import type { Dme } from "@/lib/catalog";
import { DmeArtwork } from "./DmeArtwork";

export function CatalogCard({ dme, priority = false }: { dme: Dme; priority?: boolean }) {
  return <article className={`catalog-card${dme.local_image.endsWith(".png") ? " catalog-card-badge" : ""}`} id={dme.id}>
    <div className="catalog-art"><DmeArtwork dme={dme} priority={priority} /></div>
    <div className="catalog-copy"><span>DME · EA FC 27</span><h2>{dme.name}</h2><p>Recompensa: {dme.reward}</p><div className="catalog-prices"><div><small>PS / XBOX · HIST.</small><strong>{dme.prices["PS / XBOX"]}</strong></div><div><small>PC · HIST.</small><strong>{dme.prices.PC}</strong></div></div><Link href={`/dmes/${dme.id}`}>Ver desafio <span aria-hidden="true">→</span></Link></div>
  </article>;
}
