# TR COINS na Vercel

Importe `nildaufba2024-bot/Trcoins` com a raiz do projeto. O preset é Next.js e o comando de build é `npm run build`, definidos em `vercel.json`. Não configure um diretório de saída manual.

As 25 cartas originais dos DMEs não estão no repositório público. Para mostrá-las na Vercel, disponibilize os arquivos com autorização de uso em um host HTTPS, mantendo os caminhos `/assets/dmes/...`, e configure `NEXT_PUBLIC_DME_ASSET_BASE_URL` com a origem desse host, sem barra final. Enquanto a origem não estiver configurada, a interface mostra “Arte indisponível” no lugar de imagens quebradas. O catálogo, os nomes e os preços permanecem presentes.

Antes de liberar a versão pública, confirme que todas as 125 variações referenciadas no catálogo respondem no host autorizado. `npm run check:dme-assets` verifica a presença dos arquivos em uma cópia local. Use `.env.example` como lista das demais variáveis; ajuste `NEXT_PUBLIC_SITE_URL` ao domínio final, confirme os contatos comerciais e mantenha `NEXT_PUBLIC_ENABLE_INDEXING=false` até a revisão final.
