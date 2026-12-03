# TR COINS — preparação para Vercel

O projeto usa Next.js. Importe o repositório `nildaufba2024-bot/Trcoins` com a raiz do projeto, o preset **Next.js** e `npm run build`. `vercel.json` fixa esses dois valores; o `prebuild` gera `public/gtr.css` e verifica as imagens dos DMEs. Não defina um diretório de saída manual.

As imagens originais dos 25 DMEs estão fora do GitHub enquanto a autorização de distribuição não estiver confirmada. Antes de uma implantação, disponibilize os arquivos autorizados em um host HTTPS preservando os caminhos `/assets/dmes/...` e configure `NEXT_PUBLIC_DME_ASSET_BASE_URL` na Vercel com a origem desse host, sem barra final. O build falha claramente se os arquivos locais estiverem ausentes e a origem não estiver configurada. Confirme também que todas as imagens respondem nessa origem antes da publicação.

Use `.env.example` como lista de variáveis: configure `NEXT_PUBLIC_SITE_URL` para o endereço final e mantenha `NEXT_PUBLIC_ENABLE_INDEXING=false` durante a revisão. `TR_WHATSAPP`, `TR_INSTAGRAM_URL` e `TR_TIKTOK_URL` continuam sem valores até a confirmação dos contatos comerciais. Nenhuma credencial deve ser colocada no repositório.

Os preços exibidos continuam históricos. Contatos comerciais e condições vigentes precisam de confirmação antes de qualquer publicação. A configuração do repositório, por si só, não cria nem publica um projeto na Vercel.
