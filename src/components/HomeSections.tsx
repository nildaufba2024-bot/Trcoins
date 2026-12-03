import Link from "next/link";
import type { ReactNode } from "react";
import { dmes, type Dme } from "@/lib/catalog";
import { Icon } from "./Icon";
import { DmeArtwork } from "./DmeArtwork";

export function SectionHeading({ eyebrow, title, description, index }: { eyebrow: string; title: ReactNode; description: string; index: string }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p>{description}</p></div><span className="section-index">{index}</span></div>;
}

export function Hero() {
  return <div className="hero-panel"><div className="hero-art" role="img" aria-label="Estádio de futebol à noite e moeda personalizada TR COINS" /><div className="hero-copy"><p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> TR COINS · EA FC 27</p><h1>SEU TIME.<br />SEU JOGO.<br /><em>SUAS COINS.</em></h1><p className="hero-lead">Escolha a plataforma, o método e a quantidade para consultar as opções de coins.</p><div className="hero-buttons"><Link className="button button-lime hero-button" href="/coins">Comprar coins</Link><Link className="button button-ghost" href="/servicos">Ver serviços</Link></div></div><div className="hero-facts"><span><Icon name="i-game" /> PS / Xbox e PC</span><span><Icon name="i-card" /> Valores a confirmar</span><span>PRÉVIA LOCAL</span></div></div>;
}

export function ProofStrip() {
  return <section className="shell proof-strip" aria-label="Opções técnicas preservadas"><div className="proof-intro">JOGUE DO SEU JEITO <span>Escolhas preservadas na interface</span></div><div><Icon name="i-game" /><span>PS/Xbox ou PC</span></div><div><Icon name="i-bolt" /><span>3 métodos</span></div><div><Icon name="i-card" /><span>Pagamento a definir</span></div><div><Icon name="i-headset" /><span>Canal em configuração</span></div></section>;
}

const services = [
  { number: "01", art: "service-matches", icon: "i-game", alt: "Bola TR COINS e estádio à noite", title: "WL, Rivals e Squad Battles", description: "Nossos jogadores disputam suas partidas para você garantir as recompensas.", type: "partidas" },
  { number: "02", art: "service-challenges", icon: "i-method-sniper", alt: "Escudo TR COINS dourado em um estádio", title: "Desafios e objetivos", description: "Completamos desafios e objetivos do Ultimate Team para liberar recompensas.", type: "desafios" },
  { number: "03", art: "service-dme", icon: "i-dme", alt: "Quadro tático TR COINS com cartas genéricas de elenco", title: "Montagem de DME", description: "Montamos e enviamos seus Desafios de Montagem de Elenco para resgatar recompensas.", type: "servico-dme" },
];

export function ServicesSection() {
  return <section className="shell section-space" id="servicos"><SectionHeading eyebrow="SERVIÇOS" title="Selecione um serviço." description="Partidas, desafios e montagem de DME. Consulte disponibilidade e orçamento antes do pedido." index="01 — SERVIÇOS" /><div className="service-grid">{services.map((service) => <article key={service.number} className={`service-card ${service.art}`}><div className="service-art" role="img" aria-label={service.alt} /><div className="service-content"><span className="service-no"><Icon name={service.icon} /> SERVIÇO {service.number}</span><h3>{service.title}</h3><p>{service.description}</p><Link className="service-link" href={`/atendimento?tipo=${service.type}`}><Icon name={service.icon} /> Pedir orçamento <span aria-hidden="true">→</span></Link></div></article>)}</div></section>;
}

export function DmeCard({ dme }: { dme: Dme }) {
  return <article className="dme-card"><div className="dme-art"><DmeArtwork dme={dme} /></div><div className="dme-body"><span className="dme-type">DME · EA FC 27</span><h3>{dme.name}</h3><p>Recompensa: {dme.reward}</p><div className="dme-price"><small>PS / XBOX · histórico</small><strong>{dme.prices["PS / XBOX"]}</strong></div><Link className="dme-detail" href={`/dmes/${dme.id}`}>Ver ficha</Link></div></article>;
}

export function DmeSpotlight() {
  return <section className="dme-band" id="dmes"><div className="shell"><SectionHeading eyebrow="VITRINE DE DMES" title="Recompensas em foco." description="Prévia de quatro entre as 25 fichas auditadas. Imagens e valores históricos da matriz requerem confirmação antes de qualquer publicação comercial." index="02 — DMES" /><p className="carousel-hint">Deslize para ver mais fichas →</p><div className="dme-grid" tabIndex={0} aria-label="Prévia de DMEs; deslize horizontalmente no celular">{dmes.slice(0, 4).map((item) => <DmeCard key={item.id} dme={item} />)}</div><div className="section-bottom"><span>25 fichas preservadas por ID no catálogo local</span><Link className="text-link" href="/dmes">Explorar catálogo completo <span aria-hidden="true">↗</span></Link></div></div></section>;
}

const steps = [
  { number: "01", name: "process-controller", title: "Configure", description: "Escolha plataforma, método e quantidade no simulador." },
  { number: "02", name: "process-magnifier", title: "Confira", description: "Veja o valor exibido e os requisitos do método antes de continuar." },
  { number: "03", name: "support-headset", title: "Converse", description: "O pré-pedido fica preparado para consulta quando o canal TR COINS estiver ativo." },
];

export function ProcessSection() {
  return <section className="shell section-space process-section" id="como-funciona"><SectionHeading eyebrow="DO SIMULADOR AO PEDIDO" title={<>Como <em>funciona</em></>} description="Escolha, confira e consulte as condições atuais." index="03 — PROCESSO" /><div className="process-grid">{steps.map((step) => <article key={step.number}><span className="step-mark">{step.number}</span><picture className="process-icon" aria-hidden="true"><source type="image/avif" srcSet={`/assets/tr-visual-v2/${step.name}-${step.name === "support-headset" ? 512 : 384}.avif 1x, /assets/tr-visual-v2/${step.name}-${step.name === "support-headset" ? 1024 : 768}.avif 2x`} /><img src={`/assets/tr-visual-v2/${step.name}-${step.name === "support-headset" ? 512 : 384}.webp`} alt="" width="512" height="341" loading="lazy" /></picture><h3>{step.title}</h3><p>{step.description}</p></article>)}</div><div className="requirements-note"><Icon name="i-shield" /><p>Sniper e Buy Now exigem mercado de transferências liberado e espaços na lista. O método Lance tem requisitos diferentes. Consulte as condições completas antes de pedir.</p></div></section>;
}

export function CredibilitySection() {
  return <section className="shell review-section" aria-labelledby="review-heading"><div className="review-visual"><img src="/assets/brand/tr-logo-160.webp" srcSet="/assets/brand/tr-logo-160.webp 1x, /assets/brand/tr-logo-320.webp 2x" width="160" height="150" alt="Logotipo TR COINS" loading="lazy" /><span>IDENTIDADE TR</span></div><div className="review-copy"><p className="eyebrow">CONFIANÇA COM CONTEXTO</p><h2 id="review-heading">Informação clara antes do pedido.</h2><p>Plataforma, método e quantidade são escolhidos no simulador. O canal comercial e as formas de pagamento da TR COINS serão configurados após confirmação.</p><p className="review-caveat">Depoimentos e vídeos não entram na composição comercial até a confirmação de uso de imagem, voz e conteúdo.</p></div></section>;
}

const questions = [
  ["Como consultar coins do EA FC 27?", "Escolha plataforma, método e quantidade no simulador. Você poderá consultar o pedido quando o canal comercial estiver configurado."],
  ["Quanto custa 1 milhão de coins no EA FC 27?", "O valor varia conforme plataforma e método. Os números exibidos são históricos; confirme o valor vigente antes do pedido."],
  ["Quais plataformas posso selecionar?", "O simulador oferece PS/Xbox e PC. A disponibilidade comercial da TR COINS será confirmada no atendimento."],
  ["Quais são as formas de pagamento?", "As formas de pagamento ainda não foram confirmadas. Esta prévia não processa pagamentos."],
  ["Qual a diferença entre Sniper, Buy Now e Lance?", "São três métodos com prazos e requisitos distintos. Veja as condições de cada um antes de continuar."],
  ["Preciso ter o mercado de transferências desbloqueado?", "Sniper e Buy Now exigem o mercado liberado. Lance tem requisitos diferentes; confira o método no simulador."],
  ["Quanto tempo demora a entrega das coins?", "O prazo depende do método e da disponibilidade. Confirme a estimativa atual antes de pedir."],
  ["Vocês também fazem DMEs?", "Consulte as 25 fichas do catálogo. A disponibilidade, o preço vigente e a autorização de uso das imagens serão confirmados antes da oferta."],
];

export function FaqSection() {
  const topicIcons = ["i-coins", "i-bolt", "i-game", "i-card", "i-method-lance", "i-shield", "i-clock", "i-dme"];
  return <section className="shell section-space faq-section" id="duvidas"><SectionHeading eyebrow="RESPOSTAS DIRETAS" title={<>Perguntas <em>frequentes</em></>} description="Encontre as respostas para consultar coins, DMEs e serviços." index="04 — DÚVIDAS" /><div className="faq-list">{questions.map(([question, answer], index) => <details key={question}><summary><Icon name={topicIcons[index]} className="faq-topic-icon" />{question}<Icon name="i-plus" /></summary><p>{answer}</p></details>)}</div></section>;
}

export function ContactBanner() {
  return <section className="shell contact-section" id="contato"><picture className="contact-coin" aria-hidden="true"><source type="image/avif" srcSet="/assets/gtr/elements/coin-element-384.avif 1x, /assets/gtr/elements/coin-element-768.avif 2x" /><img src="/assets/gtr/elements/coin-element-768.webp" alt="" width="768" height="512" loading="lazy" /></picture><div><p className="eyebrow">ATENDIMENTO</p><h2>Pronto para conversar?</h2><p>O canal TR COINS será ativado após a confirmação dos contatos e condições comerciais.</p></div><Link className="button button-lime contact-button" href="/atendimento"><Icon name="i-chat" /> Ver canal de atendimento</Link></section>;
}
