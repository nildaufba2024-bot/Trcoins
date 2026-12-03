import Link from "next/link";
import { brand } from "@/config/brand";

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-inner"><div className="footer-brand"><img src="/assets/brand/tr-logo-160.webp" srcSet="/assets/brand/tr-logo-160.webp 1x, /assets/brand/tr-logo-320.webp 2x" alt="TR COINS" width="90" height="85" /><p>Coins, serviços e DMEs para EA FC 27.</p></div><div><span className="footer-label">NAVEGAÇÃO</span><p><Link href="/#buy">Comprar coins</Link> · <Link href="/#servicos">Serviços</Link> · <Link href="/dmes">DMEs</Link> · <Link href="/#duvidas">Dúvidas</Link></p></div><div><span className="footer-label">INSTITUCIONAL</span><p><Link href="/atendimento">Atendimento</Link> · <Link href="/privacidade">Privacidade</Link> · {brand.instagram ? <a href={brand.instagram} rel="noopener noreferrer" target="_blank">Instagram</a> : <span>Instagram a configurar</span>} · {brand.tiktok ? <a href={brand.tiktok} rel="noopener noreferrer" target="_blank">TikTok</a> : <span>TikTok a configurar</span>}</p></div></div><div className="shell footer-bottom"><span>TR COINS · Prévia local</span><span>GTR Design Supremo</span></div></footer>;
}

export function SecondaryFooter() {
  return <footer className="shell catalog-footer"><Link href="/">← Home</Link><span>TR COINS · GTR Design Supremo</span></footer>;
}
