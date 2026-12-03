import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactBanner, FaqSection, ProcessSection } from "@/components/HomeSections";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "Suporte", description: "Atendimento, métodos, requisitos, pagamentos e perguntas frequentes da TR COINS." };

export default function SuportePage() {
  return <><SiteHeader /><main className="app-category-page support-page" id="conteudo"><div className="support-hero"><div className="shell app-page-heading"><p className="eyebrow">CENTRAL TR COINS</p><h1>Como podemos <em>ajudar?</em></h1><p>Encontre respostas e consulte o atendimento quando o canal estiver ativo.</p></div></div><ContactBanner /><section className="shell support-facts" aria-label="Condições importantes"><article><Icon name="i-method-sniper" /><h2>Métodos de entrega</h2><p>Sniper, Buy Now e Lance têm requisitos e prazos diferentes. Confira os detalhes no simulador.</p><Link href="/coins">Ver métodos <span aria-hidden="true">→</span></Link></article><article><Icon name="i-card" /><h2>Pagamentos e preços</h2><p>Os valores exibidos são históricos. Formas de pagamento e preços vigentes dependem de confirmação.</p></article><article><Icon name="i-shield" /><h2>Privacidade</h2><p>O pré-pedido não é enviado automaticamente e não há pagamento real nesta prévia.</p><Link href="/privacidade">Política de privacidade <span aria-hidden="true">→</span></Link></article></section><FaqSection /><ProcessSection /></main></>;
}
