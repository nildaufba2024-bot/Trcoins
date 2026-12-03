# TR COINS

Cópia independente da última matriz aprovada da Escobar Coins. A alteração deste projeto é exclusivamente de identidade: nome, logotipo, cores, artes com a moeda TR e identificadores. O simulador, os dados históricos, os métodos, as rotas e as 25 fichas de DME permanecem na estrutura aprovada.

## Prévia local

1. `npm ci`
2. Copie `.env.example` para `.env.local` e configure apenas os dados próprios já confirmados.
3. `npm run build`
4. `npm run start -- --port 3107`

Os preços exibidos são históricos da matriz e não constituem oferta atual da TR COINS. O canal de atendimento permanece sem link externo até `TR_WHATSAPP` ser configurado. Não há pagamento real. A indexação fica desativada por padrão.

## Recursos e distribuição

As 25 imagens de cartas e o material de pesquisa de origem permanecem apenas nesta cópia local, excluídos do Git por falta de autorização de distribuição comercial comprovada. Assim, uma importação direta do repositório na Vercel exibirá espaços de imagem vazios até que sejam fornecidos recursos autorizados nas mesmas rotas em `public/assets/dmes/`. Não remova nem substitua informações das cartas para suprir essa pendência.

Os arquivos mestres e as versões anteriores da Escobar Coins permanecem fora desta cópia, intactos. As artes TR geradas neste projeto têm resolução nativa de 1672 × 941 (hero desktop), 941 × 1672 (hero mobile) e 1536 × 1024 (moeda). As variantes WebP/AVIF são otimizadas, sem alegação de geração 4K nativa.

## Verificação

`npm test`, `npm run typecheck` e `npm run build` verificam a lógica, os tipos e a compilação. `python tests/e2e.py` testa as 28 rotas em sete larguras, o simulador e as interações contra um servidor local na porta 3107. O teste de navegador depende da instalação local do Playwright existente neste workspace.

Nenhum remoto Git ou implantação de produção foi configurado.
