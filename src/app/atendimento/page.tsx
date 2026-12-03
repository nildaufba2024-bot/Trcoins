import type { Metadata } from "next";
import { dmes } from "@/lib/catalog";
import { SecondaryHeader } from "@/components/SiteHeader";
import { SecondaryFooter } from "@/components/SiteFooter";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Atendimento", description: "Consulte as condições da TR COINS quando o canal comercial estiver configurado.", robots: { index: false, follow: false } };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const first = (value: string | string[] | undefined) => typeof value === "string" ? value : "";

export default async function AtendimentoPage({ searchParams }: Props) {
  const query = await searchParams;
  const type = first(query.tipo);
  const platform = first(query.plataforma);
  const consoleChoice = first(query.console);
  const method = first(query.metodo);
  const amount = first(query.quantidade);
  const dme = dmes.find((item) => item.id === first(query.id));
  let message = "Olá! Quero consultar as condições atuais da TR COINS.";
  if (type === "coins" && ["PS / XBOX", "PC"].includes(platform) && ["Sniper", "Buy Now", "Lance"].includes(method) && /^\d{4,8}$/.test(amount)) {
    const platformLabel = platform === "PS / XBOX" && ["PlayStation", "Xbox"].includes(consoleChoice) ? consoleChoice : platform;
    message = `Olá! Quero consultar o valor vigente e as condições para ${Number(amount).toLocaleString("pt-BR")} coins, plataforma ${platformLabel}, método ${method}.`;
  } else if (type === "dme" && dme) {
    message = `Olá! Quero consultar o DME ${dme.name} (${dme.id}). Pode confirmar preço vigente e disponibilidade?`;
  } else if (["partidas", "desafios", "servico-dme"].includes(type)) {
    const labels: Record<string, string> = { partidas: "WL, Rivals e Squad Battles", desafios: "Desafios e objetivos", "servico-dme": "Montagem de DME" };
    message = `Olá! Quero solicitar um orçamento atualizado para ${labels[type]}. Pode confirmar condições e disponibilidade?`;
  }
  const whatsapp = brand.whatsapp ? `https://api.whatsapp.com/send?phone=${encodeURIComponent(brand.whatsapp)}&text=${encodeURIComponent(message)}` : null;
  return <><SecondaryHeader /><main className="shell local-main" id="conteudo"><p className="eyebrow">CANAL TR COINS</p><h1>Atendimento<br /><em>TR COINS.</em></h1><p className="local-lead">WhatsApp: <strong>{brand.whatsapp ?? "a configurar"}</strong>. Confira o texto do pré-pedido antes de continuar.</p><div className="message-grid"><article className="contact-preview"><span>PRÉ-PEDIDO</span><h2>Mensagem preparada</h2><p>{message}</p>{whatsapp ? <a className="button button-lime contact-external" href={whatsapp} target="_blank" rel="noopener noreferrer">Abrir WhatsApp para consultar</a> : <span className="button button-lime contact-external" aria-disabled="true">Canal a configurar</span>}</article><article><span>CONDIÇÕES</span><h2>Valor vigente</h2><p>Os preços exibidos no simulador e nas fichas são referências históricas. Confirme valor, disponibilidade, prazo e requisitos da TR COINS antes de qualquer pedido.</p></article><article><span>PRIVACIDADE</span><h2>Você decide quando enviar</h2><p>Esta página não envia mensagens automaticamente. O link externo será habilitado somente após a configuração do canal.</p></article></div><p className="local-note">Nenhum pagamento é realizado nesta etapa. A integração comercial depende de validação das condições atuais.</p></main><SecondaryFooter /></>;
}
