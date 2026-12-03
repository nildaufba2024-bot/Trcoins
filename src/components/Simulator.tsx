"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { amountToSliderPosition, amounts, formatCoins, historicalPriceForAmount, parseCoins, sliderPositionToAmount, type Method, type Platform } from "@/lib/pricing";
import { Icon } from "./Icon";

const methods: Array<{ name: Method; icon: string; detail: string; note: string }> = [
  { name: "Sniper", icon: "i-method-sniper", detail: "15 min a 1 h · sem limite diário", note: "Requisito: mercado liberado no Companion, 6 mil coins na conta e 10 espaços livres." },
  { name: "Buy Now", icon: "i-method-buy", detail: "30 min a 4 h · até 2,1kk/dia", note: "Requisito: mercado liberado no Companion, 2 mil coins na conta e 10 espaços livres. Limite anunciado: 2,1kk/dia." },
  { name: "Lance", icon: "i-method-lance", detail: "Manual · mercado liberado não exigido", note: "Método manual: mercado liberado não exigido. Informe a quantidade de coins em caixa no pedido." },
];
const quickLabels = ["50 mil", "100 mil", "1 milhão", "5 milhões", "30 milhões"];

export function Simulator() {
  const [consoleChoice, setConsoleChoice] = useState<"PlayStation" | "Xbox" | "PC">("PlayStation");
  const platform: Platform = consoleChoice === "PC" ? "PC" : "PS / XBOX";
  const [method, setMethod] = useState<Method>("Sniper");
  const [rawAmount, setRawAmount] = useState("100.000");
  const amount = parseCoins(rawAmount);
  const historical = amount === null ? null : historicalPriceForAmount(platform, method, amount);
  const sliderPosition = amount === null ? 1 : amountToSliderPosition(amount);
  const contactQuery = new URLSearchParams({ tipo: "coins", plataforma: platform, console: consoleChoice, metodo: method, quantidade: String(amount ?? "") });
  const currentMethod = methods.find((item) => item.name === method)!;
  const selectAmount = (value: number) => setRawAmount(formatCoins(value));
  const stepAmount = (direction: -1 | 1, step = 1) => setRawAmount((previous) => formatCoins(Math.max(amounts[0], Math.min(amounts[amounts.length - 1], (parseCoins(previous) ?? 100_000) + direction * step))));
  const holdDelay = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdRepeat = useRef<ReturnType<typeof setInterval> | null>(null);
  const heldAt = useRef(0);
  const repeated = useRef(false);
  const stopHolding = () => {
    if (holdDelay.current) clearTimeout(holdDelay.current);
    if (holdRepeat.current) clearInterval(holdRepeat.current);
    holdDelay.current = null;
    holdRepeat.current = null;
  };
  const startHolding = (event: PointerEvent<HTMLButtonElement>, direction: -1 | 1) => {
    if (event.currentTarget.disabled) return;
    stopHolding();
    repeated.current = false;
    heldAt.current = Date.now();
    holdDelay.current = setTimeout(() => {
      repeated.current = true;
      stepAmount(direction);
      holdRepeat.current = setInterval(() => {
        const elapsed = Date.now() - heldAt.current;
        const step = elapsed >= 8000 ? 100_000 : elapsed >= 5000 ? 10_000 : elapsed >= 3000 ? 1000 : elapsed >= 2200 ? 100 : elapsed >= 1400 ? 10 : 1;
        stepAmount(direction, step);
      }, 75);
    }, 420);
  };
  const clickStep = (direction: -1 | 1) => {
    if (repeated.current) { repeated.current = false; return; }
    stepAmount(direction);
  };
  useEffect(() => () => {
    if (holdDelay.current) clearTimeout(holdDelay.current);
    if (holdRepeat.current) clearInterval(holdRepeat.current);
  }, []);

  return <div className="simulator-panel" id="buy">
    <div className="sim-head"><div><span className="section-kicker">SIMULADOR DE COINS</span><h2>Monte seu pedido</h2><p>Escolha as opções para consultar a referência de preço.</p></div><span className="sim-num">EA FC 27</span></div>
    <div className="field-block"><span className="field-label">01 <i /> Plataforma</span><div className="segmented" id="platforms" role="group" aria-label="Plataforma">
      <button className={consoleChoice === "PlayStation" ? "selected" : ""} type="button" aria-pressed={consoleChoice === "PlayStation"} data-platform="PS / XBOX" onClick={() => setConsoleChoice("PlayStation")}><Icon name="i-platform-pad" /><span>PlayStation</span></button>
      <button className={consoleChoice === "Xbox" ? "selected" : ""} type="button" aria-pressed={consoleChoice === "Xbox"} data-platform="XBOX" onClick={() => setConsoleChoice("Xbox")}><Icon name="i-platform-console" /><span>Xbox</span></button>
      <button className={consoleChoice === "PC" ? "selected" : ""} type="button" aria-pressed={consoleChoice === "PC"} data-platform="PC" onClick={() => setConsoleChoice("PC")}><Icon name="i-platform-pc" /><span>PC</span></button>
    </div></div>
    <div className="field-block methods-block"><span className="field-label">02 <i /> Método de entrega</span><div className="method-list" id="methods" role="group" aria-label="Método de entrega">
      {methods.map((item) => <button key={item.name} type="button" className={`method ${method === item.name ? "selected" : ""}`} aria-pressed={method === item.name} data-method={item.name} onClick={() => setMethod(item.name)}><span className="method-icon"><Icon name={item.icon} /></span><span className="method-copy"><strong>{item.name}</strong><small>{item.detail}</small></span><span className="radio-dot" /></button>)}
    </div><p className="method-note" id="method-note">{currentMethod.note}</p></div>
    <div className="quantity-block"><div className="quantity-top"><label className="field-label" htmlFor="quantity-input">03 <i /> Quantidade de coins</label><span className="micro-note">50 mil a 30 milhões</span></div>
      <div className="quantity-control-row"><button className="quantity-step" type="button" aria-label="Diminuir quantidade em uma coin; segure para acelerar" onPointerDown={(event) => startHolding(event, -1)} onPointerUp={stopHolding} onPointerCancel={stopHolding} onPointerLeave={stopHolding} onClick={() => clickStep(-1)} disabled={amount === amounts[0]}>−</button><div className={`quantity-input-wrap ${amount === null ? "error" : ""}`}><img className="quantity-coin" src="/assets/gtr/elements/coin-element-96.webp" srcSet="/assets/gtr/elements/coin-element-96.webp 1x, /assets/gtr/elements/coin-element-192.webp 2x" width="42" height="28" alt="" aria-hidden="true" /><input id="quantity-input" type="text" value={rawAmount} inputMode="numeric" autoComplete="off" aria-describedby="quantity-help" aria-invalid={amount === null} onFocus={(event) => event.currentTarget.select()} onChange={(event) => setRawAmount(event.target.value)} onBlur={() => { if (amount !== null) setRawAmount(formatCoins(amount)); }} /><span>COINS</span></div><button className="quantity-step" type="button" aria-label="Aumentar quantidade em uma coin; segure para acelerar" onPointerDown={(event) => startHolding(event, 1)} onPointerUp={stopHolding} onPointerCancel={stopHolding} onPointerLeave={stopHolding} onClick={() => clickStep(1)} disabled={amount === amounts[amounts.length - 1]}>+</button></div>
      <p id="quantity-help" className="quantity-help">Digite a quantidade desejada. +/− ajustam uma coin por toque; segure para acelerar.</p>
      <input id="quantity-slider" className={`quantity-slider ${amount === null ? "custom-amount" : ""}`} type="range" min="0" max="4" step="0.001" value={sliderPosition} aria-label="Quantidade de coins" aria-valuetext={amount === null ? "Quantidade inválida" : `${formatCoins(amount)} coins`} style={{ "--range-progress": `${sliderPosition * 25}%` } as CSSProperties} onChange={(event) => selectAmount(sliderPositionToAmount(Number(event.target.value)))} />
      <div className="quick-amounts" id="quick-amounts" role="group" aria-label="Seleção rápida de cinco quantidades">{amounts.map((value, index) => <button key={value} type="button" data-amount={value} aria-pressed={amount === value} className={amount === value ? "selected" : ""} onClick={() => selectAmount(value)}>{quickLabels[index]}</button>)}</div>
    </div>
    <div className={`quote ${historical ? "" : "unavailable"}`} aria-live="polite"><div className="quote-top"><span>{historical?.proportional ? "ESTIMATIVA HISTÓRICA" : "VALOR HISTÓRICO"}</span><span id="quote-context">{consoleChoice} · {method}</span></div><div className="quote-value-row"><div className="quote-price" id="quote-price">{amount === null ? "Quantidade inválida" : historical?.total ?? "Cotação a confirmar"}</div><img className="quote-coin" src="/assets/gtr/elements/coin-element-96.webp" srcSet="/assets/gtr/elements/coin-element-96.webp 1x, /assets/gtr/elements/coin-element-192.webp 2x" width="70" height="47" alt="" aria-hidden="true" /></div>
      <div className="quote-receive" id="quote-receive">{historical ? <><Icon name="i-check" /> {formatCoins(amount!)} coins {historical.proportional ? "para consulta" : "solicitadas"}</> : amount === null ? "Informe uma quantidade entre 50 mil e 30 milhões." : "Sem referência de preço para essa quantidade."}</div>
      <ul className="quote-benefits" aria-label="Resumo"><li><Icon name="i-bolt" /> Métodos à escolha</li><li><Icon name="i-shield" /> Consulta sem pagamento</li><li><Icon name="i-headset" /> Canal a configurar</li></ul>
      {historical ? <Link className="button button-lime quote-button" href={`/atendimento?${contactQuery.toString()}`}><Icon name="i-card" /> {historical.proportional ? "Consultar valor vigente" : "Continuar pedido"} <span aria-hidden="true">→</span></Link> : <span className="button button-lime quote-button" aria-disabled="true">Informe uma quantidade válida</span>}
      <p>{historical?.proportional ? "Estimativa proporcional ao preço histórico de 100 mil coins em 02/12/2026. Confirme o valor vigente antes de pedir." : "Preço histórico de 02/12/2026. Confirme o valor atual antes de pedir."}</p>
    </div>
  </div>;
}
