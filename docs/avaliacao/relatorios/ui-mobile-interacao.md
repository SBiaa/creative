# Diego Fontes, UI mobile e interação — avaliação

**Quem sou:** Diego Fontes, 31 anos, designer de interação mobile-first. Testo num Android intermediário de 360 px, com o polegar, em 4G instável, chegando pelo link do WhatsApp ou do Instagram.

**O que eu tentei fazer:**
- ⚠️ Abrir o link da /revenda colado no WhatsApp e ver a prévia: não há imagem nem título Open Graph, então a prévia sai pelada.
- ✅ Entender a proposta da /revenda na primeira tela de 360 × 780 (título, texto, botão laranja e canecas cabem).
- ✅ Trocar de produto e de modelo na vitrine com o polegar (abas, miniaturas e setas de 48 px).
- ⚠️ Arrastar para o lado o "Como funciona": funciona, mas não diz em que passo estou.
- ⚠️ Achar um botão de WhatsApp ou de cadastro no meio da /revenda: não tem. Só no topo e lá no fim.
- ✅ Preencher o cadastro no celular: o teclado numérico abre, o autocompletar funciona e o texto tem 16 px ou mais, sem zoom.
- ⚠️ Navegar pela home em 360 px: o menu vira 3 linhas e empurra o botão principal para a borda da dobra.
- ⚠️ Registrar um pedido pelo painel no celular (lendo o código): dá para fazer, mas é apertado.
- ⚠️ Ver a comissão no painel no celular: os cartões empilham bem, mas a lista de pedidos é uma tabela de 6 colunas com rolagem lateral.

## Resumo
A /revenda foi pensada para o celular, e dá para perceber: as abas e as miniaturas viram faixas que rolam com snap, os alvos têm 44 a 48 px, há resposta ao toque, o hover só vale para mouse e o "reduzir movimento" é respeitado com cuidado. A home ficou para trás. O menu quebra em três linhas, a colagem de polaroids se sobrepõe e corta legendas, e cinco quadrados vazios de "Foto:" esticam a página para quase 10 mil px. O que mais pesa para o meu público, que chega pelo WhatsApp: o link não tem prévia (Open Graph) e, depois do hero da /revenda, não há nenhum botão de ação ou de WhatsApp por uns 5.000 px. No painel o revendedor consegue trabalhar, mas o topo fixo com o menu quebrado ocupa uns 25% da tela e as tabelas não viram cartões.

## Notas (0 a 10)
- **Responsividade: 6.** A /revenda está sólida em 360 px, sem rolagem lateral na página. A home tem menu em 3 linhas, polaroids que se cobrem, texto cortado na caneca de "Feliz Aniversário" e uma grade de produtos que vira uma coluna enorme.
- **Toque e ergonomia: 6.** Os botões da /revenda e as setas estão no tamanho certo. Faltam um botão fixo de WhatsApp ou cadastro na zona do polegar, os links do menu da home ficam com uns 20 px de altura, e no painel os chips têm 32 a 38 px.
- **Interações e motion: 7.** O movimento é bem feito e tem propósito: crossfade sem piscada, pílula que desliza, contagem do 20% e revelação ao rolar com fallback sem JS. Mas a foto grande não aceita swipe, o carrossel de passos não mostra posição e o hero começa invisível.
- **Desempenho percebido: 6.** Usa `next/image`, `next/font` e `priority` no hero. Em compensação, a vitrine monta as 15 fotos de uma vez e cada uma das 7 divisórias "rasgadas" aplica filtros SVG de turbulência, que são pesados num Android médio.
- **Formulários no celular: 7.** `type="tel"`, `autocomplete`, campos de 48 px e fonte de 17 px estão certos. Faltam `enterkeyhint`, o formulário está girado 1,2°, o e-mail não diz claramente que é opcional e o formulário da home não tem o campo de e-mail.
- **Painel no celular: 5.** Os inputs têm 44 px e 16 px de fonte, e os cartões de comissão empilham. Mas o cabeçalho fixo fica enorme, "Meus pedidos" é uma tabela de 6 colunas com rolagem lateral e o novo pedido esconde os rótulos a partir do segundo item.

## O que funciona
- O hero da /revenda cabe na primeira tela de 780 px com o CTA laranja por volta de y≈550, onde o polegar alcança (`src/app/revenda/page.tsx:75-97`).
- As abas de produto viram faixa rolável e a aba tocada é trazida para dentro com `scrollIntoView`, respeitando "reduzir movimento" (`VitrineProdutos.tsx:185-195`, `revenda.css:815-828`).
- Há indicador "MODELO 1 DE 5", o nome do modelo tem `aria-live`, as miniaturas têm 56 px em faixa com snap e as setas têm 48 px (`VitrineProdutos.tsx:210-270`, `revenda.css:425-427, 733-749`).
- Os cartões do "Como funciona" deixam o próximo aparecer na borda e há a dica "arrasta pro lado →" só no celular (`revenda.css:451-471, 755`).
- Resposta ao toque com `:active scale(.97)`, hover restrito a `(hover:hover) and (pointer:fine)` e um bloco de `prefers-reduced-motion` completo (`revenda.css:850-870, 1025-1053`).
- A revelação ao rolar só esconde conteúdo depois que o JS montou e revela também o que foi pulado numa rolagem rápida (`Revelar.tsx`).
- No cadastro: `type="tel"`, `autocomplete="name/tel/address-level2/email"`, fonte de 17 px (o iOS não dá zoom), botão de 52 px, "Enviando…" e link de WhatsApp direto como plano B (`FormCadastro.tsx`).
- No painel, os campos têm 44 px e fonte de 16 px, e o "+ Novo pedido" laranja aparece no Início e em Meus pedidos.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | alto | Todas as rotas públicas; `src/app/layout.tsx:23-27`, `src/app/revenda/page.tsx:11-15` | Não existe `openGraph` nem `og:image`, e falta `metadataBase`. O HTML da /revenda só tem `description`. | Quase todo mundo chega por link no WhatsApp ou no Instagram. Sem imagem e título de prévia, o link parece spam e perde clique. | Criar `opengraph-image` (1200×630, com a caneca do gato e "Seja revendedor(a)"), `og:title`/`og:description` por página e `metadataBase`. |
| 2 | alto | /revenda no celular; `revenda.css:703` (`.rv-hdr-cta {display:none}`) | No celular o botão do topo some. Depois do CTA do hero não há nenhum botão de ação ou de WhatsApp até o formulário, uns 5.000 px abaixo. | Quem se convence no "20%" ou no FAQ precisa rolar muito ou voltar ao topo. Perde-se a conversão no pico de interesse. | Barra fixa inferior (ou FAB de WhatsApp) que aparece depois do hero: "Quero revender" + ícone do WhatsApp, com 48 px e respeitando `safe-area-inset-bottom`. |
| 3 | alto | /painel no celular; `painel.css:37-47, 304-307, 562` | O topo é `sticky` e, em ≤720 px, o menu passa a quebrar linha (`flex-wrap`). O revendedor tem 7 itens, mais a marca, o nome e Sair: são 3 ou 4 linhas fixas, uns 180 a 200 px de 780. | Sobra pouca tela para registrar um pedido. Com o teclado aberto, praticamente só se vê o cabeçalho. | Topo compacto (marca + "Menu" ou barra inferior com 4 itens: Início, Pedidos, Comissões, Mais), ou manter a faixa rolável sem quebrar e sem `sticky` no celular. |
| 4 | alto | /painel/pedidos; `src/app/painel/pedidos/page.tsx:91-124` | "Meus pedidos" é uma `<table>` de 6 colunas dentro de `.pn-rolar`. Em 360 px é preciso rolar para o lado para ver Total e Comissão, e só o número do pedido é tocável. | É a tela que o revendedor mais abre no celular. Rolagem lateral dentro de um cartão é incômoda e o alvo de toque é minúsculo. | Em ≤700 px, mostrar cada pedido como cartão inteiro tocável: cliente, status, total e comissão em duas linhas. O mesmo para "A receber" em Comissões. |
| 5 | médio | Home 360 px; `Header.tsx:21-30`, `globals.css:209-226` | Não há menu compacto: os 4 links e o CTA quebram em 3 linhas, uns 240 px antes do título. Os links não têm altura mínima (cerca de 20 px de alvo). O CTA do hero cai em y≈740, na borda da dobra. | A primeira tela é gasta com menu e o botão principal fica escondido. Os links são difíceis de acertar com o polegar. | Em ≤560 px, mostrar logo + "Quero revender" e mover os links para um menu (ou para a faixa abaixo). Links com `min-height: 44px`. |
| 6 | médio | Home 360 px, colagem do Hero; `Hero.tsx:41-94`, `globals.css:866-881` | As polaroids encolhem para 160 a 180 px, mas continuam sobrepostas: "feita só pra ela" fica cortada pela segunda foto e o selo "!C exclusiva" cobre a legenda "kit de boas-vindas". | A colagem é a "foto de capa" da home no celular e chega com texto cortado. | Em ≤560 px, mostrar só 2 polaroids, sem sobrepor as legendas, ou usar uma faixa horizontal com snap. |
| 7 | médio | Home, "Saiu do estúdio"; `globals.css:458-460` | `minmax(200px,1fr)` vira uma coluna em 360 px: são 5 quadrados de uns 312 px com "Foto: …", quase 1.900 px de rolagem sem conteúdo real. | Rolagem longa e vazia no 4G cansa e passa a impressão de site inacabado. | Em ≤560 px, grade de 2 colunas ou faixa com snap, e trocar os placeholders pelas fotos que já existem em `public/revenda`. |
| 8 | médio | /revenda, vitrine; `VitrineProdutos.tsx:224-239` | As 15 fotos de todos os produtos ficam montadas no mesmo círculo (`fill`, `sizes 80vw`). Quando o círculo entra na tela, o lazy-load baixa todas juntas. | No 4G instável a vitrine disputa banda com o resto. É bom para o crossfade, mas caro para quem nem vai tocar nas abas. | Montar só as fotos do produto atual e fazer pré-carga da próxima aba no `pointerdown`/hover, ou dar prioridade só à foto visível. |
| 9 | médio | /revenda, divisórias; `Rasgo.tsx:41-53` | São 7 SVGs largos com dois filtros de `feTurbulence` e `feDisplacementMap` cada. As divisórias 0 e 2 ainda animam `fill`/`stroke` por 400 ms a cada troca de aba, refazendo o filtro a cada quadro. | Filtro de turbulência é rasterizado na CPU em muitos Androids. Pode travar a rolagem e a troca de aba justamente no aparelho do meu público. | Exportar o rasgo como imagem (SVG sem filtro ou WebP/PNG com máscara) e trocar a cor por `mask` + `background-color`. |
| 10 | médio | /revenda, vitrine; `VitrineProdutos.tsx:221-241` | A foto grande do produto não aceita swipe: só setas e miniaturas. | No celular, o gesto natural numa foto de produto é arrastar. Hoje o arrasto não faz nada. | Aceitar swipe horizontal no `.rv-prod__circle` (pointer events com limiar) chamando `go(±1)`, sem prender a rolagem vertical (`touch-action: pan-y`). |
| 11 | médio | /painel/pedidos/novo; `NovoPedido.tsx:53-97`, `painel.css:411-415` | Do segundo item em diante, "Produto", "Qtd." e "Subtotal" ficam só para leitor de tela (`pn-sr`). A quantidade é `type="number"` sem botões − e +. O "Remover" tem 40 px e fica colado ao subtotal. | No celular cada item vira um bloco de 2 linhas sem rótulo e é fácil se perder. Digitar quantidade no teclado numérico é mais lento que tocar em +. | Cada item como mini-cartão com rótulos sempre visíveis, stepper −/+ de 44 px e "Remover" como ícone separado. |
| 12 | médio | Home, Cadastro; `Cadastro.tsx:52-82` | O formulário da home não tem e-mail, enquanto o da /revenda tem ("pra acessar o painel"). | Quem se cadastra pela home não ganha acesso ao painel pelo mesmo fluxo: vira dois caminhos diferentes para a mesma pessoa. | Unificar os dois formulários (usar `FormCadastro` também na home). |
| 13 | baixo | /revenda, "Como funciona"; `page.tsx:107-121` | O carrossel tem dica de arrastar e o próximo cartão aparece na borda, mas não há bolinhas nem "2 de 4". | Não dá para saber quantos passos faltam. | Pontos de posição sincronizados com `scroll-snap`, ou numerar "1/4" no cartão. |
| 14 | baixo | /revenda, hero; `revenda.css:942-945` | O título, o texto e o CTA começam com `opacity:0` e sobem por 700 ms (com atraso de até 210 ms). | No 4G a primeira pintura do título atrasa e o LCP piora. A primeira impressão parece "lenta". | Deixar o `h1` visível desde o início e animar só o eyebrow e as canecas, ou encurtar para cerca de 300 ms. |
| 15 | baixo | /revenda, formulário; `revenda.css:616-620` | O cartão do formulário fica girado 1,2° (e entra girado 4°). | Inputs e texto digitado girados ficam serrilhados em tela de baixa densidade e parecem tortos quando o teclado abre. | Girar só a moldura (pseudo-elemento) e deixar os campos retos. |
| 16 | baixo | /revenda e home, formulários | Falta `enterkeyhint="next"`/`"send"`. O e-mail opcional não diz "opcional". | Pequenos atritos de teclado e dúvida se o campo é obrigatório. | `enterkeyhint` em cada campo e "(opcional)" explícito. |
| 17 | baixo | /painel, filtros e menu; `painel.css:54-60, 225-236` | Os chips de filtro têm uns 32 px de altura e os links do menu uns 38 px. | Abaixo dos 44 px, é fácil tocar no vizinho. | `min-height: 44px` nos chips e links do painel. |
| 18 | baixo | Home, "Por que"; `PorQue.tsx:29-46` | Na caneca de 100 px o "Feliz Aniversário" aparece cortado ("Aniversári"). | Detalhe visual que parece erro. | Quebrar a linha ou reduzir a fonte do rótulo dentro da caneca. |
| 19 | baixo | /entrar e /painel; `painel.css:7` | O painel e o login usam fonte de sistema, enquanto o site usa Chelsea Market. | Quem sai do site para o login sente que mudou de produto. | Usar a fonte da marca nos títulos e botões do login (os títulos já usam a fonte manuscrita). |

## Celular de 360 px

**Home (`/`), de cima a baixo (página com ~9.800 px de altura):**
1. **Cabeçalho (0 a 240 px):** logo, depois "Catálogos / Produtos", "Como funciona / Blog" e o botão azul "Quero revender", em 3 linhas. ⚠️ Aperta: não é fixo nem compacto e os links são alvos pequenos.
2. **Hero (240 a 1.300 px):** selo "estúdio de presentes criativos", título em 5 linhas, texto com "[X%] de comissão" (placeholder visível) e o botão laranja "Quero ser revendedor(a)" por volta de y≈740. ⚠️ O botão fica na borda da primeira dobra. Logo abaixo, "Ver catálogos".
3. **Colagem de polaroids (~440 px):** ❌ Quebra: a legenda "feita só pra ela" é coberta pela segunda polaroid e o selo "!C exclusiva" tapa "kit de boas-vindas". As fotos são placeholders.
4. **Faixa azul de categorias:** quebra em 3 linhas centralizadas. OK.
5. **"Folheie os catálogos":** cartões em coluna ("Kits de fim de ano", com a fita NOVO, e "Onboarding e brindes"), cada um com o placeholder "Capa do catálogo" e um botão. Depois "Próximo mês" tracejado. OK, mas é longo.
6. **"Saiu do estúdio":** ⚠️ Aperta (no sentido de esticar): 5 quadrados de uns 312 px com "Foto: …", quase 1.900 px de rolagem vazia.
7. **"Como funciona a revenda":** 4 passos em coluna com ícones e números. OK.
8. **Bloco escuro "Você não vende caneca…":** lista com ✦ e as duas canecas em cartões empilhados. ⚠️ "Feliz Aniversário" aparece cortado dentro da caneca.
9. **"Quanto você ganha":** cartão azul com "[X%]", "[REGRAS DA COMISSÃO]" e "[R$ 500]". Encaixa, mas é placeholder puro.
10. **"Bora revender com a gente?":** polaroid "chega assim" de 260 px e formulário (nome, WhatsApp, cidade, botão laranja de 2 linhas, link do WhatsApp quebrando o número em 2 linhas). OK.
11. **Rodapé:** logo, @s7.creative e telefone. ⚠️ Some: não há link para a "Área do revendedor" (na /revenda tem).

**/revenda, de cima a baixo (~7.000 px de altura, sem rolagem lateral na página):**
1. **Cabeçalho (~70 px):** só o logo. ⚠️ Some: o botão "Quero revender" é escondido no celular e não há link de login.
2. **Hero (70 a 850 px):** "REVENDA !CREATIVE", título em 4 linhas com "exclusivo" grifado, parágrafo de 6 linhas, botão laranja "Quero revender" em y≈550 ✅ e "a partir de 20% de lucro por pedido". Em seguida, as canecas genérica e !Creative lado a lado, com o selo EXCLUSIVA. Cabe tudo ✅.
3. **Rasgo + vitrine azul (~850 a 2.200 px):** "O que você vai vender" com a pílula teal. A faixa de abas corta "Chav…" na borda, o que já é dica de que rola ✅. Depois "MODELO 1 DE 5", nome grande, tagline, círculo branco de 288 px com a foto, a faixa de miniaturas de 84 px ("Coração" sai pela borda, de propósito) e as setas de 48 px centralizadas. ⚠️ A foto grande não aceita swipe.
4. **"Como funciona" (fundo branco):** "arrasta pro lado →" e cartões de 240 px girados, com o próximo aparecendo na borda ✅. ⚠️ Não há indicador de posição.
5. **Cartão escuro "20%":** número contando, exemplo "R$ 100 → R$ 20" e a nota "[Como e quando o revendedor recebe…]" (placeholder). Encaixa e invade de leve o rasgo azul, o que é intencional e fica bonito.
6. **Bloco azul "Você não vende caneca…":** 3 motivos com traço laranja à mão. OK. ⚠️ Daqui até o formulário não há nenhum botão de ação.
7. **FAQ (fundo branco):** 6 perguntas abertas, sem sanfona. Legível, mas 4 das 6 respostas são "[Definir]" ou placeholders. Sem sanfona a lista fica longa, mas pelo menos não esconde nada.
8. **Cadastro azul:** "Bora fazer parte do !Creative?" e o cartão creme girado com Nome, WhatsApp, Cidade, E-mail ("pra acessar o painel"), botão de 52 px e "ou chama direto". ⚠️ O cartão torto deixa os campos inclinados.
9. **Rodapé escuro com rasgo:** logo, slogan e os links "@s7.creative · WhatsApp · Área do revendedor", que quebram em 2 linhas. OK, mas são links de texto de 15 px colados um no outro (alvo pequeno).

## O que falta
1. **Prévia de compartilhamento** (Open Graph com imagem) em `/`, `/revenda` e `/blog`, porque o canal é o WhatsApp.
2. **Ação persistente no celular**: barra inferior ou FAB de WhatsApp na /revenda e na home.
3. **Modo cartão no painel** para pedidos e comissões abaixo de 700 px, e uma navegação inferior compacta para o revendedor.
4. **Swipe na vitrine** e indicador de posição no carrossel de passos.
5. **Fotos reais** no lugar dos "Foto: …" da home, o que também reduziria a rolagem.
6. **`theme-color`** e ícone `apple-icon` para a barra do navegador e para quem salva o site na tela inicial.
7. **"Mostrar senha"** no /entrar, porque digitar senha no celular sem ver é a maior fonte de erro de login.

## Na minha voz
Coloque uma imagem de prévia no link e um botão fixo de WhatsApp na /revenda. Quem chega pelo celular precisa clicar no link e encontrar o botão de cadastro sem rolar 5.000 px. O resto da /revenda já está no nível certo.

## Perguntas que ficaram sem resposta
- Qual a proporção real de acesso por celular e por qual app (WhatsApp ou Instagram)? O navegador interno do Instagram tem quirks com `window.open` para `wa.me`.
- Depois que o `window.open` leva a pessoa para o app do WhatsApp, ela volta para a página? Hoje a confirmação "Cadastro recebido!" só aparece se ela voltar.
- O revendedor vai registrar pedido mais pelo celular ou pelo computador? Isso define se o painel precisa de navegação inferior.
- Existe meta de peso de página ou de LCP para o 4G? Sem medição em aparelho real, os itens 8, 9 e 14 são estimativa pelo código.
