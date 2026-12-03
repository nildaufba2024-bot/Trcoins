"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";

const items = [
  { href: "/", label: "Início", icon: "i-game" },
  { href: "/coins", label: "Coins", icon: "i-diamond" },
  { href: "/dmes", label: "DMEs", icon: "i-card" },
  { href: "/servicos", label: "Serviços", icon: "i-trophy" },
  { href: "/suporte", label: "Suporte", icon: "i-headset" },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  return <nav className="bottom-nav" aria-label="Navegação do aplicativo"><div className="bottom-nav-inner">{items.map(({ href, label, icon }) => {
    const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`) || (href === "/suporte" && (pathname === "/atendimento" || pathname === "/privacidade"));
    return <Link key={href} href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}><Icon name={icon} /><span>{label}</span></Link>;
  })}</div></nav>;
}
