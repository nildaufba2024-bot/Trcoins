"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "./Icon";

const navigation = [
  ["Comprar coins", "#buy"], ["Serviços", "#servicos"], ["DMEs", "#dmes"],
  ["Como funciona", "#como-funciona"], ["Dúvidas", "#duvidas"], ["Atendimento", "#contato"],
] as const;

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  return <>
    <div className="prototype-ribbon">GTR Design Supremo · valores históricos de 02/12/2026 · valor vigente a confirmar</div>
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/#top" aria-label="TR COINS, início"><img src="/assets/brand/tr-mark-96.webp" srcSet="/assets/brand/tr-mark-96.webp 1x, /assets/brand/tr-mark-192.webp 2x" alt="" width="48" height="34" /><span>TR <strong>COINS</strong></span></Link>
        <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav>
        <div className="header-actions"><Link className="button button-lime header-cta" href="#buy">Comprar coins</Link><Link className="mobile-buy" href="#buy">Comprar</Link><details className="mobile-menu" ref={menu}><summary className="icon-button menu-button" aria-label="Abrir menu"><Icon name="i-menu" /></summary><nav aria-label="Menu mobile">{navigation.map(([label, href]) => <Link href={href} key={href} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</Link>)}</nav></details></div>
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
