"use client";

import Link from "next/link";
import { Icon } from "./Icon";

const navigation = [
  ["Início", "/", "i-home"], ["Coins", "/coins", "i-coins"], ["DMEs", "/dmes", "i-dme"],
  ["Serviços", "/servicos", "i-trophy"], ["Suporte", "/suporte", "i-headset"],
] as const;

export function SiteHeader({ home = false, compact = false, ribbonText }: { home?: boolean; compact?: boolean; ribbonText?: string }) {
  return <>
    <div className={`prototype-ribbon ${home ? "home-ribbon" : ""} ${compact ? "compact-ribbon" : ""} ${ribbonText ? "campaign-ribbon" : ""}`}>{ribbonText ?? "TR COINS · prévia local · valores históricos, cotação vigente a confirmar"}</div>
    <header className={`site-header ${home ? "home-header" : ""} ${compact ? "compact-header" : ""}`}>
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="TR COINS, início"><img src="/assets/brand/tr-mark-96.webp" srcSet="/assets/brand/tr-mark-96.webp 1x, /assets/brand/tr-mark-192.webp 2x" alt="" width="48" height="34" /><span>TR <strong>COINS</strong></span></Link>
        <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map(([label, href, icon]) => <Link href={href} key={href}><Icon name={icon} /><span>{label}</span></Link>)}</nav>
        <div className="header-actions"><Link className="button button-lime header-cta" href="/coins">Comprar coins</Link><Link className="mobile-buy" href="/coins"><Icon name={home ? "i-coins" : "i-diamond"} /> Coins</Link></div>
      </div>
    </header>
  </>;
}

export function SecondaryHeader({ backHref = "/", backLabel = "Voltar à home" }: { backHref?: string; backLabel?: string }) {
  return <>
    <div className="prototype-ribbon">GTR Design Supremo · prévia local · condições comerciais a confirmar</div>
    <header className="catalog-header shell"><Link className="brand" href="/"><img src="/assets/brand/tr-mark-96.webp" srcSet="/assets/brand/tr-mark-96.webp 1x, /assets/brand/tr-mark-192.webp 2x" alt="" width="48" height="34" /><span>TR <strong>COINS</strong></span></Link><Link href={backHref}>{backLabel}</Link></header>
  </>;
}
