# TR COINS

Cópia independente da última matriz aprovada da Escobar Coins, com identidade TR COINS e navegação de aplicativo em cinco telas: Início, Coins, DMEs, Serviços e Suporte. Início abre com o vídeo enviado para a TR COINS e encaminha às outras telas. O simulador fica em Coins com seus 30 registros históricos. As 25 fichas de DME preservam IDs, dados e imagens locais.

## Prévia local

1. `npm ci`
2. Copie `.env.example` para `.env.local` e configure apenas os dados próprios já confirmados.
3. `npm run build`
4. `npm run start -- --port 3107`

Os preços exibidos são históricos da matriz e não constituem oferta atual da TR COINS. O canal de atendimento permanece sem link externo até `TR_WHATSAPP` ser configurado. Não há pagamento real. A indexação fica desativada por padrão.

O vídeo de abertura começa pausado, com capa horizontal independente. O cliente pode reproduzir, pausar, ativar o áudio e ampliar o novo vídeo horizontal de 1280 × 720 sem distorção. A tela exibe os 10 segundos completos do `VIDEO NOVO.mp4`, conforme solicitado pelo responsável comercial. O arquivo mestre permanece preservado em `research/video/`; os MP4 anteriores continuam disponíveis para reversão. A tela Início apresenta, abaixo do vídeo, os quatro cards do modelo visual fornecido.

O PWA possui manifesto, ícones, barra de navegação fixa e service worker. O cache armazena somente recursos estáticos próprios e a tela de contingência offline. Páginas, preços, dados pessoais e imagens de cartas não são colocados em cache pelo service worker. A instalação exige HTTPS ou `localhost`; no Chrome/Edge use a opção **Instalar app** e no Safari iOS use **Adicionar à Tela de Início**.

## Recursos e distribuição

As 25 imagens de cartas e o material de pesquisa de origem permanecem apenas nesta cópia local, excluídos do Git por falta de autorização de distribuição comercial comprovada. Assim, uma importação direta do repositório na Vercel exibirá espaços de imagem vazios até que sejam fornecidos recursos autorizados nas mesmas rotas em `public/assets/dmes/`. Não remova nem substitua informações das cartas para suprir essa pendência.

Os arquivos mestres e as versões anteriores da Escobar Coins permanecem fora desta cópia, intactos. As artes TR geradas neste projeto têm resolução nativa de 1672 × 941 (hero desktop), 941 × 1672 (hero mobile) e 1536 × 1024 (moeda). As variantes WebP/AVIF são otimizadas, sem alegação de geração 4K nativa.

## Verificação

`npm test`, `npm run typecheck` e `npm run build` verificam a lógica, os tipos e a compilação. `python scripts/run_local_regression.py` testa as 31 rotas em sete larguras, o simulador, as cinco telas, a busca de DME, o service worker e a contingência offline. `python scripts/homologate_mobile.py` verifica as sete resoluções mobile solicitadas, de 320 × 568 a 430 × 932. Os testes de navegador dependem da instalação local do Playwright existente neste workspace.

Nenhuma implantação de produção foi realizada.
