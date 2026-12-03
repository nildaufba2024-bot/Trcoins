import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { Simulator } from "@/components/Simulator";

export const metadata: Metadata = { title: "Coins", description: "Simule plataforma, método e quantidade de coins. Valores históricos sujeitos a confirmação." };

export default function CoinsPage() {
  return <><SiteHeader /><main className="shell app-category-page coins-page" id="conteudo"><div className="app-page-heading"><p className="eyebrow">EA FC 27 · COINS</p><h1>Monte seu <em>pedido.</em></h1><p>Escolha plataforma, método e quantidade. Consulte o valor vigente antes de continuar.</p></div><Simulator /></main></>;
}
