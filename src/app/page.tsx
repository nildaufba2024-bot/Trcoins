import { SiteHeader } from "@/components/SiteHeader";
import { HomeVideo } from "@/components/HomeVideo";
import Link from "next/link";

export default function HomePage() {
  return <>
    <SiteHeader home />
    <main id="conteudo" className="app-home">
      <section className="home-stage" aria-label="TR COINS">
        <HomeVideo />
        <div className="home-statement home-model-statement">
          <p className="home-model-kicker">TR COINS • EA FC 27</p>
          <h1>SEU TIME. SEU JOGO.<br /><em>SUAS COINS.</em></h1>
          <span className="home-statement-stroke" aria-hidden="true" />
          <img className="home-model-crown" src="/assets/home-model/crown.webp" alt="" width="152" height="113" />
        </div>
      </section>
      <section className="shell home-destinations home-model-destinations" aria-label="Escolha seu caminho">
        <div className="home-destinations-heading home-model-heading"><span className="eyebrow">ESCOLHA SEU CAMINHO</span><h2>O que você quer fazer?</h2></div>
        <nav className="home-destination-list home-model-list" aria-label="Acesso rápido">
          <Link className="home-destination-primary home-model-card" href="/coins"><span className="home-model-art"><img src="/assets/home-model/coins.webp" alt="" width="175" height="115" /></span><span className="home-model-divider" aria-hidden="true" /><span className="home-model-copy"><strong>Comprar coins</strong><small>Abra o simulador e monte seu pedido</small></span><span className="home-model-arrow" aria-hidden="true">›</span></Link>
          <Link className="home-model-card" href="/dmes"><span className="home-model-art"><img src="/assets/home-model/dmes.webp" alt="" width="175" height="114" /></span><span className="home-model-divider" aria-hidden="true" /><span className="home-model-copy"><strong>DMEs</strong><small>Desafios e montagem de elenco</small></span><span className="home-model-arrow" aria-hidden="true">›</span></Link>
          <Link className="home-model-card" href="/servicos"><span className="home-model-art"><img src="/assets/home-model/rivals.webp" alt="" width="177" height="124" /></span><span className="home-model-divider" aria-hidden="true" /><span className="home-model-copy"><strong>FUT Champions e Rivals</strong><small>Dispute, evolua nas divisões e conquiste recompensas</small></span><span className="home-model-arrow" aria-hidden="true">›</span></Link>
          <Link className="home-model-card" href="/suporte"><span className="home-model-art"><img src="/assets/home-model/support.webp" alt="" width="165" height="127" /></span><span className="home-model-divider" aria-hidden="true" /><span className="home-model-copy"><strong>Suporte</strong><small>Atendimento rápido e especializado</small></span><span className="home-model-arrow" aria-hidden="true">›</span></Link>
        </nav>
        <p className="home-history-note home-model-note"><span aria-hidden="true">i</span> Valores exibidos são históricos. Confirme as condições vigentes antes de pedir.</p>
      </section>
    </main>
  </>;
}
