"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { amounts, formatCoins, lookupHistoricalPrice, parseCoins, type Method, type Platform } from "@/lib/pricing";
import { Icon } from "./Icon";

const methods: Array<{ name: Method; icon: string; detail: string; note: string }> = [
  { name: "Sniper", icon: "i-method-sniper", detail: "15 min a 1 h · sem limite diário", note: "Requisito: mercado liberado no Companion, 6 mil coins na conta e 10 espaços livres." },
  { name: "Buy Now", icon: "i-method-buy", detail: "30 min a 4 h · até 2,1kk/dia", note: "Requisito: mercado liberado no Companion, 2 mil coins na conta e 10 espaços livres. Limite anunciado: 2,1kk/dia." },
  { name: "Lance", icon: "i-method-lance", detail: "Manual · mercado liberado não exigido", note: "Método manual: mercado liberado não exigido. Informe a quantidade de coins em caixa no pedido." },
];
const quickLabels = ["50 mil", "100 mil", "1 milhão", "5 milhões", "30 milhões"];

export function Simulator() {
  const [platform, setPlatform] = useState<Platform>("PS / XBOX");
  const [method, setMethod] = useState<Method>("Sniper");
  const [rawAmount, setRawAmount] = useState("100.000");
  const amount = parseCoins(rawAmount);
  const historical = amount === null ? null : lookupHistoricalPrice(platform, method, amount);
  const selectedIndex = amount === null ? -1 : amounts.indexOf(amount as typeof amounts[number]);
  const contactQuery = new URLSearchParams({ tipo: "coins", plataforma: platform, metodo: method, quantidade: String(amount ?? "") });
  const currentMethod = methods.find((item) => item.name === method)!;
  const selectAmount = (value: number) => setRawAmount(formatCoins(value));

  return <div className="simulator-panel" id="buy">
    <div className="sim-head"><div><span className="section-kicker">SIMULADOR DE COINS</span><h2>Monte seu pedido</h2><p>Escolha as opções para consultar os valores registrados.</p></div><span className="sim-num">EA FC 27</span></div>
    <div className="field-block"><span className="field-label">01 <i /> Plataforma</span><div className="segmented" id="platforms" role="group" aria-label="Plataforma">
      <button className={platform === "PS / XBOX" ? "selected" : ""} type="button" aria-pressed={platform === "PS / XBOX"} aria-label="PS / Xbox" data-platform="PS / XBOX" onClick={() => setPlatform("PS / XBOX")}><span className="platform-icons" aria-hidden="true"><Icon name="i-platform-pad" /><Icon name="i-platform-console" /></span><span>PS / Xbox</span></button>
      <button className={platform === "PC" ? "selected" : ""} type="button" aria-pressed={platform === "PC"} data-platform="PC" onClick={() => setPlatform("PC")}><Icon name="i-platform-pc" /><span>PC</span></button>
    </div></div>
    <div className="field-block methods-block"><span className="field-label">02 <i /> Método de entrega</span><div className="method-list" id="methods" role="group" aria-label="Método de entrega">
      {methods.map((item) => <button key={item.name} type="button" className={`method ${method === item.name ? "selected" : ""}`} aria-pressed={method === item.name} data-method={item.name} onClick={() => setMethod(item.name)}><span className="method-icon"><Icon name={item.icon} /></span><span className="method-copy"><strong>{item.name}</strong><small>{item.detail}</small></span><span className="radio-dot" /></button>)}
    </div><p className="method-note" id="method-note">{currentMethod.note}</p></div>
    <div className="quantity-block"><div className="quantity-top"><label className="field-label" htmlFor="quantity-input">03 <i /> Quantidade de coins</label><span className="micro-note">50 mil a 30 milhões</span></div>
      <div className={`quantity-input-wrap ${amount === null ? "error" : ""}`}><img className="quantity-coin" src="/assets/gtr/elements/coin-element-96.webp" srcSet="/assets/gtr/elements/coin-element-96.webp 1x, /assets/gtr/elements/coin-element-192.webp 2x" width="42" height="28" alt="" aria-hidden="true" /><input id="quantity-input" type="text" value={rawAmount} inputMode="numeric" autoComplete="off" aria-describedby="quantity-help" aria-invalid={amount === null} onChange={(event) => setRawAmount(event.target.value)} onBlur={() => { if (amount !== null) setRawAmount(formatCoins(amount)); }} /><span>COINS</span></div>
      <p id="quantity-help" className="quantity-help">Selecione uma quantidade auditada ou digite outro valor.</p>
      <input id="quantity-slider" className={`quantity-slider ${selectedIndex < 0 ? "custom-amount" : ""}`} type="range" min="0" max="4" step="1" value={Math.max(0, selectedIndex)} aria-label="Quantidade de demonstração" aria-valuetext={selectedIndex < 0 ? "Quantidade personalizada; arraste para uma quantidade auditada" : `${formatCoins(amount!)} coins`} style={{ "--range-progress": `${Math.max(0, selectedIndex) * 25}%` } as CSSProperties} onChange={(event) => selectAmount(amounts[Number(event.target.value)])} />
      <div className="quick-amounts" id="quick-amounts" role="group" aria-label="Seleção rápida das cinco quantidades auditadas">{amounts.map((value, index) => <button key={value} type="button" data-amount={value} aria-pressed={amount === value} className={amount === value ? "selected" : ""} onClick={() => selectAmount(value)}>{quickLabels[index]}</button>)}</div>
    </div>
    <div className={`quote ${historical ? "" : "unavailable"}`} aria-live="polite"><div className="quote-top"><span>VALOR HISTÓRICO</span><span id="quote-context">{platform === "PC" ? "PC" : "PS/Xbox"} · {method}</span></div><div className="quote-value-row"><div className="quote-price" id="quote-price">{amount === null ? "Quantidade inválida" : historical ?? "Cotação a confirmar"}</div><img className="quote-coin" src="/assets/gtr/elements/coin-element-96.webp" srcSet="/assets/gtr/elements/coin-element-96.webp 1x, /assets/gtr/elements/coin-element-192.webp 2x" width="70" height="47" alt="" aria-hidden="true" /></div>
      <div className="quote-receive" id="quote-receive">{historical ? <><Icon name="i-check" /> {formatCoins(amount!)} coins solicitadas</> : amount === null ? "Informe uma quantidade entre 50 mil e 30 milhões." : "Essa quantidade não consta das 30 medições da auditoria."}</div>
      {historical ? <Link className="button button-lime quote-button" href={`/atendimento?${contactQuery.toString()}`}>Consultar valor vigente no atendimento</Link> : <span className="button button-lime quote-button" aria-disabled="true">Cotação indisponível nesta amostra</span>}
      <p>Preço histórico da coleta de 02/12/2026. Confirme o valor atual antes de pedir.</p>
    </div>
  </div>;
}
