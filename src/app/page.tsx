import { SiteHeader } from "@/components/SiteHeader";
import { HomeVideo } from "@/components/HomeVideo";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function HomePage() {
  return <>
    <SiteHeader home />
    <main id="conteudo" className="app-home">
      <section className="home-stage" aria-label="TR COINS">
        <HomeVideo />
        <div className="home-statement">
          <p>TR COINS · EA FC 27</p>
          <h1>SEU TIME. SEU JOGO.<br /><em>SUAS COINS.</em></h1>
          <span className="home-statement-stroke" aria-hidden="true" />
        </div>
      </section>
      <section className="shell home-destinations" aria-label="O que você procura">
        <div className="home-destinations-heading"><span className="eyebrow">ESCOLHA SEU CAMINHO</span><h2>O que você quer fazer?</h2></div>
        <nav className="home-destination-list" aria-label="Acesso rápido">
          <Link className="home-destination-primary" href="/coins"><Icon name="i-coins" /><span><strong>Comprar coins</strong><small>Abra o simulador e monte seu pedido</small></span><span aria-hidden="true">›</span></Link>
          <Link href="/dmes"><Icon name="i-dme" /><span><strong>Explorar DMEs</strong><small>Veja as 25 fichas do catálogo</small></span><span aria-hidden="true">›</span></Link>
          <Link href="/servicos"><Icon name="i-trophy" /><span><strong>Ver serviços</strong><small>Partidas, desafios e montagem de DME</small></span><span aria-hidden="true">›</span></Link>
        </nav>
        <p className="home-history-note"><span aria-hidden="true">ⓘ</span> Valores exibidos são históricos. Confirme as condições vigentes antes de pedir.</p>
      </section>
    </main>
  </>;
}
