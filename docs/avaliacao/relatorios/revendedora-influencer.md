# Bia Lopes (revendedora influencer) — avaliação

**Quem sou:** Bia, 23 anos, Curitiba, 8 mil seguidores de papelaria e presentes, vendo pelo direct e vivo de Reels, story, CapCut e Canva.
**O que eu tentei fazer:**
- ⚠️ Usar o site como vitrine pra postar: a /revenda tem cara de marca, mas a home ainda está cheia de quadradinhos "Foto: caneca"
- ❌ Ver como o link fica colado no WhatsApp/Instagram: não aparece imagem nenhuma, só título e descrição
- ⚠️ Achar material pronto no painel: tem "Arquivos" com "Kit de divulgação" e "Conteúdos", mas é uma lista de downloads sem formato nem prévia
- ❌ Mandar um post do blog pra cliente: o blog está vazio e é feito pra recrutar revendedor, não pra vender
- ❌ Mandar o catálogo do mês como link e ter um link só meu: não existe

## Resumo
A /revenda me ganhou: tem identidade, fonte com personalidade, papel rasgado, a caneca "BOM DIA PRA QUEM?" que dá vontade de printar. Só que, como revendedora que vende online, quase nada ali me ajuda a postar. A home ainda tem fotos de mentira, o link colado no WhatsApp chega sem imagem, as fotos de produto são canecas brancas lisas (sem a arte exclusiva que é justamente o que eu vendo) e no painel eu recebo arquivos pra baixar, não um kit organizado em story/feed/legenda. E o mais importante pra mim, um link do catálogo e um link de indicação meu, não existe.

## Notas (0 a 10)
- **Vitrine instagramável: 5** — a /revenda tem estética de marca e dá vontade de printar; a home ainda tem placeholders e as fotos mostram produto liso, sem arte.
- **Material para divulgar: 3** — existe a seção "Kit de divulgação", mas sem prévia, sem formato (story 9:16, feed 4:5), sem legenda pronta, só um botão "Baixar".
- **Catálogo compartilhável: 1** — o catálogo é arquivo pra baixar no painel; não tem página pública do catálogo do mês pra eu mandar o link.
- **Conteúdos e blog: 2** — o blog público está vazio e o CTA dos posts é "Quero revender"; "Conteúdos" é só texto pra ler.
- **Ferramentas para vender online: 1** — nenhum link de indicação, nenhum rastreio, nenhum botão de compartilhar.

## O que funciona
- A identidade visual da /revenda (cores, letras manuscritas, papel rasgado, selo "exclusiva") combina com o meu feed de papelaria.
- A vitrine de modelos da /revenda (abas Canecas, Almofadas, Chaveiros…) com foto recortada no círculo é bonita e fácil de passar.
- O painel já separa "Catálogo do mês" / "Kit de divulgação" / "Outros" (`src/app/painel/arquivos/page.tsx:11-15`) e aceita vídeo e ZIP de até 200 MB: dá pra virar um kit de verdade.
- O cartão "arquivos para divulgar" no Início do painel (`src/app/painel/page.tsx:56`) me lembra que tem material novo.
- "Dúvidas e ideias" no painel: eu mandaria ideia de arte toda semana.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/`, `/revenda`, `/blog` (`src/app/layout.tsx:23-27`, `src/app/revenda/page.tsx:11-15`) | O HTML não tem nenhuma tag `og:title`, `og:image` nem `twitter:card`. Colado no WhatsApp/Instagram, o link sai sem imagem. | Link sem foto no direct parece golpe ou spam; ninguém clica. É a primeira coisa que meu seguidor vê. | Colocar `openGraph` com imagem 1200×630 (a caneca "BOM DIA PRA QUEM?") na home e na /revenda, e `opengraph-image` por rota. |
| 2 | crítico | Painel, `/painel/arquivos` | O catálogo do mês é só um arquivo pra baixar, com link que expira em 10 min (`src/app/painel/arquivos/[id]/baixar/route.ts`) e exige login. | Eu não consigo mandar um link do catálogo pro cliente, nem pôr na bio. Tenho que baixar o PDF e reenviar. | Página pública do catálogo do mês (ex.: `/catalogo/dezembro`) com fotos e botão de pedir pelo WhatsApp. |
| 3 | crítico | Site todo | Não existe link de indicação nem identificação da revendedora (nada de `?ref=`, código ou página própria). | Sem isso não tenho como provar que a venda ou o novo revendedor veio de mim, nem receber pelo que divulgo. | Link pessoal (`/r/bia`) que abre o catálogo com o meu WhatsApp e registra a origem. |
| 4 | alto | Home `/` (`src/components/Hero.tsx:59,75,90`, `Produtos.tsx:15-47`, `Catalogos.tsx:30,50`, `Cadastro.tsx:47`) | Os quadros mostram literalmente "Foto: caneca", "Foto: almofada", "Capa do catálogo", "Foto: unboxing". | Não dá pra mandar a home pra ninguém; parece site em construção. | Trocar pelas fotos reais (já existem em `public/revenda`) ou mandar a home para a /revenda até ter fotos. |
| 5 | alto | `/revenda`, vitrine de modelos | As fotos dos modelos são canecas, chinelos e almofadas brancos/lisos, sem arte. | O que eu vendo é a arte exclusiva; produto liso não dá post e não diferencia de nenhuma loja de brinde. | Fotografar cada modelo com uma arte do mês, em fundo bonito, também em 4:5 e 9:16 pra repost. |
| 6 | alto | `/painel/arquivos` (`page.tsx:67-86`) | A lista mostra só título, nome do arquivo, tamanho e data. Não tem miniatura, nem formato, nem legenda pra copiar. | Eu preciso ver a arte antes de baixar e saber se é story ou feed; no iPhone, baixar ZIP é um sofrimento. | Grade com miniatura, etiqueta "Story / Feed / Reels", botão "Copiar legenda" e baixar imagem por imagem. |
| 7 | alto | `/revenda` FAQ e cartão de ganhos (`src/app/revenda/page.tsx:50-54,145`) | Aparecem textos com cara de rascunho: "[Definir]", "[X dias úteis…]", "[Entrega / retirada / envio, e onde]", "[Como e quando o revendedor recebe…]". | Se eu mando essa página pra recrutar alguém, fico com vergonha; e eu mesma não sei prazo pra prometer ao cliente. | Preencher antes de divulgar (prazo, entrega, pedido mínimo, quando recebo). |
| 8 | médio | `/blog` | Blog vazio ("Os primeiros posts estão chegando"); cada post termina em "Quero revender" (`src/app/blog/[slug]/page.tsx:40-44`). | Não tem post de ideia de presente que eu possa mandar pro cliente; e o botão final leva meu cliente pra virar revendedor, não pra comprar comigo. | Posts de "presente pra Dia das Mães / amigo secreto" com CTA "Pedir com sua revendedora". |
| 9 | médio | `/blog/[slug]` (`page.tsx:24`) | O `openGraph` do post tem título e resumo, mas não usa a capa como imagem. | Post compartilhado também chega sem foto. | Usar `p.capa` como `og:image`. |
| 10 | médio | Painel, Conteúdos (`src/app/painel/blog/page.tsx:73-100`) | É uma lista de textos pra ler; nada de calendário de datas nem sugestão de post. | Eu planejo o mês no Canva; preciso saber com antecedência as datas e as coleções. | Calendário de conteúdo mensal com data, tema, arte e legenda sugerida. |
| 11 | baixo | `/revenda` desktop, cartão "Quanto você ganha" | Na captura o número aparece como "0%" (contador animado começa em zero). | Se alguém tira print na hora errada, sai "0% de lucro". | Começar já mostrando 20% ou animar só quando visível. |
| 12 | baixo | Site todo | Não tem botão de compartilhar nem de seguir o @s7.creative além do link no rodapé. | Eu queria repostar e marcar a marca fácil. | Botão "Compartilhar" e feed do Instagram na home. |

## O que falta
1. Imagem de compartilhamento (Open Graph) na home, /revenda, blog e posts.
2. Página pública do catálogo do mês, em link, boa no celular, com botão de pedido pelo WhatsApp.
3. Link pessoal de revendedora com rastreio de cliques, pedidos e indicações.
4. Kit de divulgação mensal organizado: artes 9:16 e 4:5, vídeo curto pra Reels, legendas e hashtags prontas pra copiar, com prévia.
5. Calendário de datas comemorativas e lançamentos do mês.
6. Fotos lifestyle dos produtos com arte (não lisos), liberadas para repost.
7. Posts de blog voltados ao cliente final, com CTA para a revendedora.
8. Reconhecimento da revendedora: destaque do mês, repost no @s7.creative, ranking.

## Na minha voz
"Gente, a página de revenda é linda, eu printaria! Mas eu colei o link no direct e veio sem foto nenhuma, e na home ainda tá escrito 'Foto: caneca'. Eu preciso de um link do catálogo pra pôr na bio e um link meu, senão como a marca sabe que a venda veio de mim? E manda as artes já no tamanho de story, com legenda, porque baixar ZIP no iPhone ninguém merece."

## Perguntas que ficaram sem resposta
- Posso usar as fotos e artes da !Creative no meu perfil e em anúncio pago? Tem regra de uso da marca?
- Ganho alguma coisa se eu indicar outra revendedora?
- Com que frequência chega arte nova no kit de divulgação, e em que dia do mês sai o catálogo?
- Qual o prazo de produção e como o produto chega? (o FAQ ainda está "[Definir]")
- A marca reposta ou marca as revendedoras no Instagram?
- Posso pedir uma amostra pra fotografar e fazer unboxing?
