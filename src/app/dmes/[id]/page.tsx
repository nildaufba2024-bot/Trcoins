import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dmes, getDme, verifiedFacts } from "@/lib/catalog";
import { SecondaryHeader } from "@/components/SiteHeader";
import { SecondaryFooter } from "@/components/SiteFooter";
import { DmeArtwork } from "@/components/DmeArtwork";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return dmes.map((dme) => ({ id: dme.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dme = getDme((await params).id);
  if (!dme) return { title: "DME não encontrado" };
  return { title: dme.name, description: `Ficha auditada de ${dme.name}. Recompensa: ${dme.reward}. Valor vigente e disponibilidade sujeitos a confirmação.`, alternates: { canonical: `/dmes/${dme.id}` } };
}

export default async function DmePage({ params }: Props) {
  const dme = getDme((await params).id);
  if (!dme) notFound();
  const facts = verifiedFacts(dme);
  return <><SecondaryHeader backHref="/dmes" backLabel="Voltar ao catálogo" /><main className="shell dme-detail-main" id="conteudo"><nav className="dme-breadcrumb" aria-label="Caminho"><Link href="/">Início</Link><span>/</span><Link href="/dmes">DMEs</Link><span>/</span><span aria-current="page">{dme.name}</span></nav><div className="dme-detail-layout"><div className="dme-detail-stage"><DmeArtwork dme={dme} detail priority /><span>ARTE ORIGINAL PRESERVADA</span></div><article className="dme-detail-copy"><p className="eyebrow">DME · EA FC 27</p><h1>{dme.name}</h1><p className="dme-detail-reward">Recompensa: <strong>{dme.reward}</strong></p>{dme.description && <p className="dme-detail-description">{dme.description}</p>}
    <div className="dme-detail-facts"><div><span>ID ORIGINAL</span><strong>{dme.id}</strong></div>{dme.repeatability_display && <div><span>REPETIBILIDADE NA AUDITORIA</span><strong>{dme.repeatability_display}</strong></div>}{facts.map(([label, value]) => <div key={label}><span>{label.toUpperCase()}</span><strong>{value}</strong></div>)}</div>
    <div className="dme-detail-quote"><span>REFERÊNCIA HISTÓRICA · 02/12/2026</span><div><p>PS / XBOX <strong>{dme.prices["PS / XBOX"]}</strong></p><p>PC <strong>{dme.prices.PC}</strong></p></div><small>Esses valores não são oferta vigente. Prazo, disponibilidade e preço atual dependem de confirmação.</small></div>
    <Link className="button button-lime dme-detail-cta" href={`/atendimento?tipo=dme&id=${encodeURIComponent(dme.id)}`}>Consultar valor vigente e disponibilidade</Link>
  </article></div></main><SecondaryFooter /></>;
}
