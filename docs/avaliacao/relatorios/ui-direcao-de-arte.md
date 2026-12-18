# Teo Andrade, direção de arte e UI — avaliação

**Quem sou:** diretor de arte, 41 anos, vindo de estúdios de branding e de e-commerce de moda e presentes. Implico com marca que promete "criativo" e entrega template.
**O que eu tentei fazer:**
- ⚠️ Ver se a marca passa "estúdio criativo, exclusivo, feito à mão" (sim no tom e na tipografia, não nas imagens)
- ✅ Ler o sistema tipográfico: famílias, escala, pares, hierarquia
- ✅ Ler a paleta e o uso de cor em home, /revenda, blog, entrar e painel
- ❌ Ver o produto com arte exclusiva. A home tem 11 PhotoSlots vazios, e 15 das 17 fotos reais mostram o produto liso, sem arte nenhuma
- ⚠️ Checar grid, ritmo e colagens no celular (desktop e 360 px)
- ⚠️ Comparar painel e blog com o site: mesma marca, mas em outro sotaque

## Resumo
A !Creative tem personalidade de verdade. O pincel do Caveat Brush, o azul profundo com laranja, as polaroids com fita e a "caneca de esquina × a !Creative" estão longe de template de loja de caneca. O problema é que a promessa é **arte exclusiva** e quase nenhuma imagem do site mostra arte. A home é uma colagem de retângulos bege escritos "Foto: caneca", e a vitrine da /revenda, a parte mais bem resolvida, mostra brindes de sublimação brancos, com cara de catálogo de fornecedor. Além disso, a home e a /revenda parecem duas marcas irmãs, cada uma com o seu sistema (`globals.css` × `revenda.css`), e o painel e o /entrar trocam a fonte da marca pela fonte do sistema. A identidade está boa e o que trava hoje é a fotografia.

## Notas (0 a 10)
- **Identidade e personalidade: 7.** Tom, letreiro e colagem são autorais, e o "a genérica × a !Creative" da /revenda é a melhor ideia de marca do site.
- **Tipografia: 6.** O display (Caveat Brush) funciona muito bem. Usar Chelsea Market, uma fonte decorativa, no texto corrido cansa a leitura e briga com o título. O Special Elite vira tique.
- **Cor: 7.** A paleta é forte e bem dosada no site (azul de fundo, laranja só em ação e destaque, turquesa como acento). Perde força no painel, que fica creme e branco quase sem laranja.
- **Imagem e fotografia: 2.** Há 11 placeholders na home, e as fotos reais são de produto liso, em 500 a 700 px, cada uma com luz e fundo diferentes.
- **Composição e grid: 6.** O hero da /revenda e a vitrine têm boa escala. Na home, três seções saem do alinhamento, e no celular a seção de produtos vira uma pilha de blocos vazios.
- **Coerência entre áreas: 5.** São três dialetos: a home (polaroid, faixa inclinada), a /revenda (rasgo de pincel, blocos azuis) e o painel/entrar (sistema neutro com título em pincel).
- **Acabamento: 5.** Ainda há colchetes à mostra ("[X%]", "[REGRAS DA COMISSÃO]", "[Definir]"), o "0%" fica congelado enquanto a animação conta e as bordas de rasgo ficam serrilhadas.

## O que funciona
- **Letreiro em pincel** (Caveat Brush) nos títulos, com a palavra-chave em laranja ("Exclusiva", "ganha", "!Creative"). É a assinatura da marca e deve ficar.
- **"a genérica × a !Creative"** no hero da /revenda (`src/app/revenda/page.tsx:75`). Em um quadro, explica o negócio inteiro. Deve virar o padrão de comparação da marca.
- **Vitrine com o nome gigante da categoria ao fundo** ("CANECA" em azul sobre azul), com o produto recortado em círculo branco e os modelos em miniatura. Tem cara de editorial, não de loja.
- **Paleta:** blocos inteiros em azul #00348f, laranja só em CTA e destaque e turquesa em selo. Isso dá hierarquia clara de ação.
- **Polaroid com fita e legenda manuscrita** ("feita só pra ela", "chega assim"). É um bom recurso de marca, desde que exista foto dentro.
- **Faixa inclinada** de categorias na home (Strip), que dá ritmo e quebra o grid de forma intencional.
- **Card de catálogo como capa de revista** (dezembro em azul, empresas em preto, "Próximo mês" tracejado). É um bom sistema, falta só a capa.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/` Hero, Catalogos, Produtos, Cadastro (`src/components/Hero.tsx:59,75,90`, `Catalogos.tsx:28,48`, `Produtos.tsx:86`, `Cadastro.tsx:47`) | São 11 PhotoSlots com texto "Foto: caneca", "Capa do catálogo" e "Foto: unboxing". A primeira dobra da home são três retângulos bege, lilás e menta. | A marca vende **imagem**. Uma home sem foto de produto em estúdio criativo parece site em construção e derruba a promessa do H1 logo na primeira tela. | Antes de publicar, preencher pelo menos o hero (3 fotos) e as 2 capas de catálogo. Se faltar foto, trocar a home pelo hero da /revenda, que já tem foto real. |
| 2 | crítico | `/revenda` vitrine (`src/components/revenda/VitrineProdutos.tsx`, `public/revenda/*`) | 15 das 17 fotos são o produto **liso**: caneca branca, almofada branca, chinelo sem estampa, squeeze branco. São fotos de fornecedor de sublimação. Só `caneca-creative.png` e `caneca-generica.png` têm arte. | A seção se chama "O que você vai vender" e mostra o que qualquer pessoa compra no atacado. O texto ao lado diz "Cada modelo sai com arte exclusiva", e a imagem desmente. | Fotografar ou fazer mockup de cada modelo **com uma arte da coleção do mês**. Manter a foto lisa só como miniatura em "modelos". |
| 3 | alto | `public/revenda/*` | As fotos variam entre 500 e 1000 px, e cada uma tem fundo, sombra e ângulo próprios: a caneca da !Creative em cinza de estúdio, a genérica em branco recortado, o chinelo em vista de cima, o squeeze deitado. | Na vitrine, o círculo de 440 px estica uma foto de 560 px, e a mistura de luzes entrega que as fotos vêm de fontes diferentes. Isso tira a cara de estúdio. | Montar um padrão único de foto (ver "Direção"), exportar em 1600 px ou mais e em WebP/AVIF. |
| 4 | alto | Texto corrido em todo o site (`src/app/layout.tsx:5`, `--font-body` = Chelsea Market, `globals.css:35`) | O texto corrido usa Chelsea Market, uma fonte display decorativa. Junto com o Caveat Brush nos títulos e o Special Elite nos rótulos, são três fontes com personalidade e nenhuma neutra. | Parágrafo longo (FAQ, "Arte única…", formulário) fica cansativo, e o título em pincel perde o contraste: quando tudo é enfeite, nada se destaca. | Manter Caveat Brush no display, trocar o texto corrido por uma sans humanista neutra (por exemplo Nunito Sans, Figtree ou Outfit) e limitar o Special Elite a selos e rótulos curtos. |
| 5 | alto | Painel e `/entrar` (`src/components/painel/painel.css:7,11`) | O painel usa `system-ui`/Segoe no texto e Caveat só no H1. O `/entrar` é um card branco genérico com botão azul e texto em Segoe, sem fita, polaroid ou laranja. | Quem vem do site, onde a marca é cheia de mão, cai numa tela de SaaS. Para o revendedor, que vive no painel, a !Creative "some". | Usar a mesma fonte de texto do site no painel (a nova sans do item 4), trazer o laranja como cor de ação principal e dar um toque de marca ao `/entrar`: uma polaroid ao lado ou a faixa inclinada no topo. |
| 6 | alto | Home × `/revenda` (`src/app/globals.css` × `src/app/revenda/revenda.css`) | São dois sistemas paralelos. A home tem header com nav, polaroids, faixa inclinada e seções creme. A /revenda tem header só com CTA, bordas de rasgo, blocos azuis e passos em cards tortos. "Como funciona" e "Você não vende caneca" aparecem nas duas com layouts diferentes. A comissão aparece como "[X%]" numa e "20%" na outra. | Parecem duas agências trabalhando na mesma marca. Quem passa de uma para a outra sente que mudou de site. | Escolher **um** sistema (o da /revenda é o mais maduro), extrair os componentes compartilhados (botão, card de passo, bloco de ganhos, título) e aposentar as versões duplicadas. |
| 7 | médio | `/` 1440 px (`globals.css:495`, `:563`, `:763`) | "Como funciona a revenda", "Você não vende caneca" e o bloco de cadastro começam em x=120, enquanto o restante da página começa em x=144. O card do formulário vai até 1320, contra 1296 do resto. | É um desalinhamento de 24 px que olho treinado pega na hora. Tira a sensação de página feita com cuidado. | Aplicar o mesmo padding lateral do `.container` nessas três seções. |
| 8 | médio | `/` 360 px, Produtos (`Produtos.tsx:86`) | Os 5 cards de produto viram 5 quadrados de largura total, um embaixo do outro, todos placeholder. São cerca de 1.500 px de bloco colorido vazio. | No celular, onde a revendedora vai abrir o link, a seção mais importante vira só rolagem. | No celular, usar um carrossel horizontal ou uma grade 2×N com fotos menores, como a /revenda já faz com os passos. |
| 9 | médio | Header no celular, `/` e `/blog` 360 px (`src/components/Header.tsx:25`) | A navegação quebra em 3 linhas (Catálogos/Produtos, Como funciona/Blog, botão) e ocupa cerca de 220 px antes do conteúdo. | A primeira tela no celular é quase só menu, e o logo perde força. | No celular, deixar logo e botão "Quero revender" numa linha e colocar o resto num menu. |
| 10 | médio | `/revenda` bordas de rasgo (`src/components/revenda/Rasgo.tsx:41-47`) | As transições de seção em pincel seco aparecem como listras horizontais serrilhadas, parecendo erro de renderização, sobretudo a borda lilás clara. | Uma textura que lê como erro deixa de ser recurso de marca e vira ruído. | Trocar por um SVG de pincel desenhado (ou PNG em 2×) com borda limpa, e no máximo 2 tipos de borda no site. |
| 11 | médio | `/revenda` "Quanto você ganha" (`src/components/revenda/Revelar.tsx:51-63`, `page.tsx:135`) | O número conta de 0 a 20 quando entra na tela. Na captura de desktop ficou "0% de lucro por pedido, no mínimo." | Se alguém tira print, compartilha ou a animação trava, a peça mais importante da página diz "0%". | Animar de um valor próximo (por exemplo de 12 a 20) ou só destacar o 20% com um traço, sem contar. |
| 12 | médio | `/` Ganhos e Como funciona, `/revenda` FAQ e card de ganhos (`src/lib/site.ts`) | Há colchetes à mostra: "[X%]", "[REGRAS DA COMISSÃO]", "[R$ 500]", "[Definir]", "[Entrega / retirada…]", "[Como e quando o revendedor recebe…]". | Para mim isso é acabamento, e para quem lê, é sinal de que ninguém revisou o site. | Preencher tudo ou esconder o bloco até ter o dado. |
| 13 | baixo | `/` faixa "Por quê" (`PorQue`) | A comparação "a de esquina × a da !Creative" é feita com canecas desenhadas em CSS (um "!C" com bola turquesa). Na /revenda, a mesma ideia usa foto real. | O mesmo argumento aparece em duas qualidades diferentes, e a versão desenhada parece ícone, não produto. | Usar as mesmas duas fotos da /revenda. |
| 14 | baixo | `/blog` vazio | O H1 em pincel sobre creme e "Os primeiros posts estão chegando" ocupam a tela toda, sem imagem e sem chamada. | Página vazia de marca criativa é uma oportunidade perdida. | Pôr uma polaroid, o link do Instagram e o CTA "Quero revender" até sair o primeiro post. |

## O que falta
1. **Sessão de fotos própria**, com cada produto já com arte da coleção, em luz e fundo padronizados. É a peça que falta para o site cumprir a promessa.
2. **Capas reais dos catálogos** (dezembro e empresas), que hoje são retângulos chapados.
3. **Fotos de contexto**: a caneca na mão, o embrulho, o unboxing e o kit empresa montado. É o que dá o "presente de verdade" das legendas.
4. **Mini guia de marca** (tokens únicos para cores, fontes, raio, sombra e os 3 enfeites permitidos), usado por home, /revenda, blog e painel.
5. **Galeria de artes** ("artes deste mês"). O diferencial é a arte e não existe lugar no site para vê-la sozinha.
6. **Imagem de capa no blog e no Open Graph**, para o link ficar bonito quando a revendedora compartilha no WhatsApp.

## Direção
1. **Toda foto de produto mostra arte, nunca o produto liso.** O fundo é creme #fef9ef em cartolina, com luz lateral suave vinda da esquerda e sombra curta. O produto fica em 3/4 e preenche 70% do quadro. Exportar em 1600 px. *Por quê:* a marca vende arte, e um fundo e uma luz únicos fazem 17 produtos diferentes parecerem de um estúdio só. O creme ainda casa com o fundo do site e dispensa o recorte em círculo.
2. **Duas famílias de texto, uma regra para cada uma.** Caveat Brush só para títulos e números de destaque, e uma sans humanista neutra para todo o resto, incluindo o painel. O Special Elite fica restrito a selos ("EXCLUSIVA", "catálogo · dezembro"). *Por quê:* o pincel só vira assinatura se tiver contraste com algo calmo ao lado. Hoje três fontes decorativas disputam a atenção.
3. **Laranja é ação, azul é palco, turquesa é selo.** Todo botão principal é laranja, em qualquer área, inclusive no painel e no /entrar. Blocos de destaque vão em azul cheio. A turquesa aparece só em etiquetas pequenas. *Por quê:* hoje o botão principal é azul no header e no /entrar e laranja no hero. Com um código fixo, o olho aprende onde clicar.
4. **No máximo dois enfeites de marca por tela, e sempre ligados a uma foto real.** A polaroid com fita emoldura foto, o brilho de 4 pontas marca o destaque e o rasgo de pincel só separa seção. Polaroid sem foto não vai ao ar. *Por quê:* polaroid vazia com fita mostra o enfeite e esconde o produto, e o enfeite só tem valor quando enquadra a arte.
5. **"A genérica × a !Creative" como formato fixo da marca**: no hero, no post do Instagram, na capa do catálogo e no painel ("arquivos para divulgar"). *Por quê:* é a ideia mais clara e mais própria do site, e repetida vira o reconhecimento da marca.

## Na minha voz
A identidade está quase lá. O letreiro e a paleta são de estúdio, mas um site que promete arte exclusiva não pode mostrar caneca branca e retângulo bege: antes de mexer em qualquer layout, faça uma diária de fotos com a arte aplicada em cada produto e unifique home, /revenda e painel num sistema só.

## Perguntas que ficaram sem resposta
- Existe banco de artes ou coleções já prontas para fotografar ou fazer mockup? Quem faz essas artes, e dá para mostrar o processo (o "feito à mão")?
- Qual das duas páginas é a principal, a home ou a /revenda? Uma das duas vai deixar de existir?
- O kit para empresas tem identidade própria (o card preto "Onboarding e brindes") ou segue a marca principal?
- Existe logo em versão vetorial, com variações (só o "!C", monocromática)? No site ele aparece só como texto em fonte.
- Qual a comissão oficial: "a partir de 20%" (/revenda) ou "[X%]" (home)?
- O painel do revendedor vai mostrar o catálogo com imagens? Em `src/app/painel/produtos` não encontrei uso de foto de produto.
