import Link from "next/link";
import { SecondaryHeader } from "@/components/SiteHeader";
import { SecondaryFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return <><SecondaryHeader /><main className="shell local-main error-main" id="conteudo"><p className="eyebrow">PÁGINA NÃO ENCONTRADA</p><h1>Essa jogada<br /><em>não existe.</em></h1><p className="local-lead">O endereço pode ter mudado. Volte ao catálogo ou à página inicial.</p><div className="error-actions"><Link className="button button-lime" href="/">Ir para a home</Link><Link className="button button-ghost" href="/dmes">Ver DMEs</Link></div></main><SecondaryFooter /></>;
}
