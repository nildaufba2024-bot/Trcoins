"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="shell local-main error-main" id="conteudo"><p className="eyebrow">ERRO TEMPORÁRIO</p><h1>Não foi possível<br /><em>carregar esta página.</em></h1><p className="local-lead">Tente novamente. Se o problema continuar, volte à página inicial.</p><button className="button button-lime" type="button" onClick={reset}>Tentar novamente</button></main>;
}
