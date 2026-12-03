import type { Metadata } from "next";
import privacyText from "@/data/privacy.json";
import { SecondaryHeader } from "@/components/SiteHeader";
import { SecondaryFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Política de privacidade", description: "Política de privacidade da TR COINS pendente de aprovação antes da publicação." };

export default function PrivacyPage() {
  return <><SecondaryHeader /><main className="shell local-main" id="conteudo"><p className="eyebrow">TR COINS · PRÉVIA LOCAL</p><h1>Política de<br /><em>privacidade.</em></h1><p className="local-lead">A versão final exige revisão e aprovação antes da publicação.</p><pre className="privacy-copy">{privacyText}</pre></main><SecondaryFooter /></>;
}
