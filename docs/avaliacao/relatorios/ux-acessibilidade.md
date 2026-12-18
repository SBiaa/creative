# Lúcia Prado (UX, acessibilidade e inclusão) — avaliação

**Quem sou:** especialista em acessibilidade digital, 45 anos, uso leitor de tela no dia a dia por baixa visão e trabalho com público de baixa renda, pouca escolaridade e conexão ruim.

**O que eu tentei fazer:**
- ⚠️ Me cadastrar como revendedora em `/revenda` só com teclado e leitor de tela: os campos têm rótulo, o erro e o sucesso são anunciados, mas ao enviar o site abre uma aba do WhatsApp sem avisar antes e eu perco o contexto.
- ⚠️ Me cadastrar pela home (`/#cadastro`): o formulário funciona, mas o contorno de foco turquesa quase some no fundo creme, e se o banco falhar o site não avisa nada.
- ⚠️ Ver os produtos da vitrine de `/revenda` com teclado: as abas e os modelos são botões de verdade e o nome do modelo é anunciado, mas as abas não respondem às setas e não estão ligadas a um painel.
- ⚠️ Ler o "Como funciona" no celular sem arrastar: o texto pede pra "arrastar pro lado" e os cartões não têm outro jeito de avançar.
- ⚠️ Entender quanto eu ganho: a home diz "[X%] de comissão", a `/revenda` diz "20%", e o FAQ responde "[Definir]".
- ✅ Entrar no painel em `/entrar`: rótulos visíveis, `autocomplete` certo e erro com `role="alert"`. Só a borda dos campos é fraca demais.
- ✅ Registrar um pedido só com teclado (lido no código de `NovoPedido.tsx`): dá certo, mas o total muda sem ser anunciado e o botão "Enviar pedido" fica desativado sem dizer por quê.
- ⚠️ Conferir pedidos e comissões com leitor de tela: as tabelas têm cabeçalho, mas o andamento do pedido depende de cor e no celular a tabela rola de lado.
- ❌ Publicar um post com capa e imagem no editor do blog só com teclado: os botões de imagem são `<label>` com `<input hidden>`, e nenhum dos dois recebe foco.

## Resumo
A base é melhor que a média: tem `lang="pt-BR"`, landmarks, títulos em ordem, rótulos de verdade nos formulários, mensagens com `role="status"`/`role="alert"`, texto alternativo bom nas fotos da `/revenda`, e a página respeita "reduzir movimento". O que mais pesa é o que fica no caminho de quem depende de teclado, de contraste ou de texto claro. As bordas dos campos e o contorno de foco da home quase não aparecem. O editor do blog não deixa enviar imagem pelo teclado. Ainda há placeholders ("[X%]", "[Definir]", "Foto: caneca") que o leitor de tela lê como se fossem conteúdo. Para o público de pouca familiaridade digital, as fontes decorativas no texto corrido, o salto inesperado para o WhatsApp e as informações que se contradizem afastam mais que qualquer falha técnica.

## Notas (0 a 10)
- **Percepção: 5.** O texto em geral passa em AA (azul sobre creme 10,6:1), mas as bordas de campo (1,3 a 1,9:1), o foco turquesa (2,1:1), os números laranja dos passos (2,2:1) e o botão verde do WhatsApp (3,5:1) falham, e há placeholders falando no lugar de fotos.
- **Operação: 6.** Quase tudo é botão ou link nativo e funciona com Tab. Mas o envio de imagem no editor é inacessível pelo teclado, o carrossel pede gesto e o topo fixo do painel no celular cobre o que está em foco.
- **Compreensão: 5.** A linguagem é calorosa e simples, mas a comissão aparece diferente em cada página, o FAQ está incompleto, links prometem "ver catálogo" e levam a um formulário, e os campos obrigatórios não são indicados.
- **Robustez: 6.** A semântica é boa (`ol`, `dl`, `aria-pressed`, `aria-current`, texto só para leitor de tela no contador), mas o padrão de abas está incompleto, há `aria-label` em `<span>` e um `<th>` vazio.
- **Inclusão digital: 5.** O texto corrido usa fonte decorativa (Chelsea Market), os rótulos são pequenos em fonte de máquina de escrever, há dois cadastros diferentes, a `/revenda` carrega cerca de 1 MB de fotos e pesados filtros SVG em 3G, e o "arrasta pro lado" pressupõe toque.

## O que funciona
- `lang="pt-BR"`, `<header>/<nav>/<main>/<footer>`, h1 único e h2/h3 em ordem na home, `/revenda`, blog e painel (`src/app/layout.tsx:32`).
- Formulários com `<label>` envolvendo o campo, `autocomplete` correto (`name`, `tel`, `email`, `current-password`, `new-password`, `address-level2`) e `type="tel"`/`type="email"` que abrem o teclado certo no celular.
- Mensagens de retorno anunciadas: `role="status"` no sucesso e `role="alert"` no erro (FormCadastro, FormEntrar, FormEsqueci, FormSenha, NovoPedido, Editor).
- Texto alternativo descritivo nas canecas do hero da `/revenda` ("Caneca !Creative com gato emburrado e a frase…"). A vitrine tira do leitor as fotos que não estão visíveis (`aria-hidden` e `alt=""`), e as miniaturas usam `alt=""` com o nome em texto ao lado.
- Botões de seta com `aria-label` ("Modelo anterior", "Próximo modelo"), modelos com `aria-pressed` e o nome do modelo com `aria-live="polite"`.
- O "20%" que conta de 0 a 20 tem uma cópia estática só para o leitor de tela e fica parado com "reduzir movimento" (`Revelar.tsx:497-541`). O bloco `@media (prefers-reduced-motion)` da `/revenda` é cuidadoso (`revenda.css:1025-1053`).
- Passos da home com "Passo 1:" só para o leitor de tela, número decorativo com `aria-hidden` e SVGs decorativos com `aria-hidden` em todo lugar.
- Botão principal laranja com texto escuro (7,2:1), foco do painel em azul (`painel.css:338`), botões de pelo menos 40 a 56 px de altura e menu do painel com `aria-current="page"`.
- "Esqueci minha senha" dá a mesma resposta com ou sem conta e oferece o WhatsApp como saída.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/painel/blog` editor, `src/app/painel/blog/Editor.tsx:157-159` e `:270-272` | "Escolher imagem" (capa) e "Imagem" (no texto) são `<label>` com `<input type="file" hidden>`. Nenhum dos dois entra na ordem do Tab, então quem usa teclado ou leitor de tela não consegue enviar imagem (WCAG 2.1.1 Teclado). | Uma pessoa da equipe com deficiência motora ou visual não consegue publicar um post completo. | Esconder o input só visualmente (classe `.pn-sr`) e mostrar o foco no rótulo com `:focus-within`, ou usar um `<button>` que chama `input.click()`. |
| 2 | alto | Editor do blog, `Editor.tsx:55` | Toda imagem inserida no texto recebe `alt=""` e não há campo para descrever (1.1.1 Conteúdo não textual). A capa também sai com `alt=""` no blog (`Artigo.tsx:18`, `blog/page.tsx:44`). | Quando o post mostra um produto, eu não fico sabendo o que é. | Pedir "Descreva a imagem" ao inserir e guardar no `alt`. Deixar vazio só se a pessoa marcar "decorativa". |
| 3 | alto | Campos de todo o site: painel e `/entrar` `painel.css:319-331` (borda #e6dcc7 sobre branco, 1,36:1); home `globals.css:798-807` (#e4d9c2 sobre creme, 1,33:1); `/revenda` `revenda.css:643` (#aabbda sobre branco, 1,94:1) | A borda que mostra onde está o campo fica abaixo de 3:1 (1.4.11 Contraste não textual). Na captura de `/entrar` no celular, os campos quase somem. | Com baixa visão eu não acho onde digitar, principalmente no sol, com o celular no brilho baixo. | Bordas de pelo menos 3:1, por exemplo #8a7f6a sobre branco ou o azul a 60%. |
| 4 | alto | Home e blog, `globals.css:47-50` | O contorno de foco é turquesa #17c3b2 sobre creme: 2,11:1 (2.4.7 Foco visível combinado com 1.4.11). | Navegando por teclado eu perco onde estou nos links do menu e nos botões. | Usar o azul (10,6:1) ou um contorno duplo (azul por fora, branco por dentro), como já é feito na `/revenda` e no painel. |
| 5 | alto | Home `Hero.tsx:88`, `Ganhos.tsx`, `ComoFunciona.tsx:126` (de `site.ts`); `/revenda` `page.tsx:49-56` e `:145` | O leitor de tela lê "colchete X por cento colchete de comissão" e "Definir". A home diz [X%], a `/revenda` diz 20%, e o FAQ responde "[Definir]" e "[X dias úteis…]". | A primeira coisa que uma revendedora quer saber (quanto ganha, se paga pra entrar, prazo) está em branco ou contraditória. | Preencher `site.ts` e o FAQ antes de publicar e usar a mesma fonte da verdade (20%) nas duas páginas. |
| 6 | alto | Home, `ui.tsx:228-251` (PhotoSlot) em Hero, Produtos, Catalogos e Cadastro | As "fotos" são `<div>` com texto "Foto: caneca", "Capa do catálogo" e "Foto: unboxing". O leitor de tela lê isso como conteúdo, e quem enxerga vê caixas vazias. | Eu ouço "Foto: caneca" e não sei se é uma foto ou um aviso. A seção "Saiu do estúdio" promete mostrar o produto "como chega na mão do cliente" e não mostra. | Trocar pelas fotos reais, que já existem em `/public/revenda`, com `alt` descritivo. Enquanto não houver foto, marcar o slot com `aria-hidden`. |
| 7 | médio | Home, `Catalogos.tsx:35`, `:55` e `:80` | "Ver catálogo de dezembro", "Ver catálogo empresas" e "Quero receber primeiro" levam ao formulário `#cadastro` (2.4.4 Finalidade do link). | Pelo leitor de tela eu clico pra ver o catálogo e caio num formulário pedindo meu WhatsApp. Parece pegadinha. | Renomear para "Receber o catálogo de dezembro pelo WhatsApp" ou abrir o PDF de verdade. |
| 8 | médio | `/revenda` e home ao enviar o cadastro, `FormCadastro.tsx:310` e `Cadastro.tsx:313` | Ao enviar, o site abre uma aba ou o app do WhatsApp sem avisar (3.2.2 Na entrada). O botão diz só "Quero receber o catálogo". | O foco e o leitor de tela pulam para outro app. Muita gente não percebe que o cadastro já foi e não volta para ler a confirmação. | Avisar no botão ou logo acima dele ("Ao enviar, abrimos o WhatsApp com sua mensagem pronta") ou mostrar a confirmação primeiro, com um botão "Abrir WhatsApp". |
| 9 | médio | Home, `Cadastro.tsx:316` | `salvarCadastro(data).catch(() => {})`: se o banco falhar, a pessoa vê sucesso do mesmo jeito. A `/revenda` mostra o erro, a home não. | Se o WhatsApp também não abriu (bloqueador de pop-up), o contato se perde em silêncio. | Tratar o erro como na `/revenda` (`role="alert"` com o telefone para chamar). |
| 10 | médio | `/revenda` "Como funciona" no celular, `page.tsx:107-121` e `revenda.css:458-467` | A lista vira uma faixa com rolagem lateral e a dica "arrasta pro lado →". Os cartões não têm nada focável, então quem usa teclado ou acionador não tem como rolar, e a instrução depende de gesto (2.1.1 e 2.5.1). | Com teclado ou ampliação de tela eu fico só com o passo 1 e meio passo 2 visíveis (captura `revenda-360`). | No celular, empilhar os 4 passos na vertical (são curtos) ou dar `tabindex="0"` e `aria-label` à lista, com dica neutra ("veja os 4 passos"). |
| 11 | médio | `/revenda` vitrine, `VitrineProdutos.tsx:699-747` | `role="tablist"`/`role="tab"` sem `aria-controls`, sem `role="tabpanel"` e sem navegação por setas. No celular a faixa corta "Chav…" e a barra de rolagem está escondida (`scrollbar-width: none`). | O leitor anuncia "aba" e eu tento as setas, mas nada acontece. Quem enxerga pouco não sabe que existem Chinelos e Squeezes. | Completar o padrão de abas (setas, Home/End, painel ligado) ou tirar os papéis e deixar como botões com `aria-pressed`. Mostrar um sinal de "tem mais". |
| 12 | médio | `/revenda` passos, `revenda.css:481-486` | Os números 1, 2, 3, 4 são laranja #ff8d0b sobre creme: 2,21:1, com contorno fino #c96a00. Falha até para texto grande (1.4.3). | Os números organizam a leitura e somem para quem tem baixa visão. | Usar #b85f00 ou mais escuro (4,3:1 ou mais) ou o azul. |
| 13 | médio | Painel, botão "Chamar no WhatsApp" / "Falar com…", `painel.css:304` | Texto branco sobre #1f9d55: 3,49:1 em 14 px (1.4.3). | É o botão mais usado pela equipe e fica pouco legível. | Escurecer para #15803d (cerca de 5:1). |
| 14 | médio | Painel no celular, `painel.css:187-197` e `:713` | O topo é `position: sticky` e, abaixo de 720 px, o menu quebra em várias linhas (9 itens para a equipe, 7 para revendedor). Com zoom de 200%, o topo ocupa boa parte da tela e cobre o elemento em foco (2.4.11 Foco não encoberto, AA no WCAG 2.2). | Ampliando a tela, eu aperto Tab e o campo focado fica escondido atrás do menu. | No celular, não deixar o topo fixo, ou recolher o menu num botão "Menu". Usar `scroll-padding-top` com a altura do topo. |
| 15 | médio | Pedido, `pedidos/[id]/page.tsx` (`.pn-linha-tempo`, `painel.css:552-559`) | As etapas concluídas aparecem só pela cor (azul ou bege) (1.4.1 Uso de cor). O leitor só ouve `aria-current="step"` na atual. | Eu ouço "Recebido, Em produção, Pronto, Entregue" sem saber quais já foram. | Acrescentar "✓" visível e texto oculto "concluída" nas etapas feitas. |
| 16 | médio | Novo pedido, `NovoPedido.tsx:392-399` e `:406` | O total e a comissão mudam sem `aria-live`. "Enviar pedido" fica desativado enquanto não há item válido, sem explicação. | Eu mudo a quantidade e não fico sabendo o novo total. Também não sei por que não consigo enviar. | `aria-live="polite"` no bloco do total. Deixar o botão ativo e mostrar o erro "Escolha pelo menos um produto". |
| 17 | médio | Texto corrido de toda a área pública, `layout.tsx:5-9` e `globals.css:35` | O corpo inteiro usa Chelsea Market (fonte decorativa). Títulos usam Caveat Brush (pincel) e rótulos usam Special Elite (máquina de escrever, borrada) em 13 a 16 px ("MODELO 1 DE 5", nota do pagamento, rodapé, "arrasta pro lado"). | Para baixa visão, dislexia e pouca escolaridade, letra decorativa em parágrafo cansa e confunde letras parecidas (rn/m, l/I). | Deixar as fontes decorativas só nos títulos grandes e usar uma sans legível (como o painel já faz) em parágrafos, rótulos e formulários. |
| 18 | médio | `/revenda` peso em 3G | Cerca de 1 MB de imagens em `/public/revenda`. As 15 fotos da vitrine ficam montadas ao mesmo tempo (`VitrineProdutos.tsx:766-781`) e carregam juntas ao chegar na seção. Seis divisórias usam `feTurbulence`/`feDisplacementMap`, pesado em celular simples. Mais 3 fontes do Google. | Com plano pré-pago e 3G, a página demora e gasta dados. Em aparelho fraco, rolar trava. | Montar só a foto atual e as vizinhas. Trocar os filtros SVG por uma imagem estática da borda rasgada. |
| 19 | baixo | Formulários públicos `FormCadastro.tsx:328-343` e `Cadastro.tsx:345-374` | Os obrigatórios não têm indicação visual. O e-mail opcional não diz "opcional", só "(pra acessar o painel…)". Os erros são o balão nativo do navegador (3.3.2 Rótulos ou instruções). | Quem tem pouca familiaridade não sabe o que pode deixar em branco. | Escrever "(opcional)" no e-mail e "Todos os outros campos são obrigatórios". |
| 20 | baixo | Comissões da equipe, `comissoes/page.tsx:203`; menu `Menu.tsx:86` | Há um `<th />` vazio na coluna de ação. O contador do menu usa `aria-label` num `<span>` sem papel, e muitos leitores ignoram, lendo só "Avisos 3". | Leitura ambígua. | Usar `<th><span class="pn-sr">Ação</span></th>`. No contador, usar texto oculto (" novos") em vez de `aria-label`. |
| 21 | baixo | Produtos `LinhaProduto.tsx`; tabelas do painel | Em cada linha os rótulos são só "Nome", "Preço (R$)" e "Ativo", sem dizer de qual produto. As tabelas não têm `<caption>` e, no celular, rolam de lado num contêiner sem foco. | Eu ouço "Preço, editar, 35,00" vinte vezes e não sei de qual produto é. | Incluir o nome no rótulo oculto ("Preço de Caneca Clássica"). Dar `tabindex="0"` e `aria-label` ao `.pn-rolar`. No celular, mostrar pedidos em cartões. |
| 22 | baixo | Home no celular (captura `home-360`) | A legenda "feita só pra ela" do polaroid é cortada pela foto de cima ("feita só pra e"). O texto girado (strip, h2 e formulário a -1,5° e 1,2°) fica serrilhado com zoom. | É pequeno, mas texto cortado e torto pesa pra quem já enxerga com dificuldade. | Rever a sobreposição no celular e evitar girar campos de formulário. |
| 23 | baixo | Navegação pública | A home e o blog não têm link para `/entrar` nem para `/revenda`. O "Quero revender" do blog leva a `/#cadastro`, mas o cartão do post leva a `/revenda`: dois cadastros diferentes (3.2.4 Identificação consistente). No celular, a `/revenda` esconde o botão do topo (`revenda.css:703`). | A revendedora que já tem conta não acha onde entrar e fica sem saber qual cadastro é o "certo". | Um único cadastro, e "Área do revendedor" no topo de todas as páginas. |

## O que falta
1. Conteúdo real no lugar dos placeholders: comissão, regras de pagamento, FAQ e fotos com `alt` na home.
2. Envio de imagem acessível por teclado no editor, com campo de texto alternativo.
3. Um "pular para o conteúdo" no painel, onde há até 9 links antes do `<main>`, e um menu recolhível no celular.
4. Uma opção "mostrar senha" em `/entrar` e `/definir-senha`. Ajuda muito quem tem baixa visão ou digita com dificuldade.
5. Uma versão leve ou sem animação para quem tem conexão ruim, e fotos carregadas sob demanda.
6. Uma explicação em áudio ou vídeo curto, com legenda, de "como funciona" para quem lê com dificuldade. O público principal se comunica por WhatsApp e por áudio.
7. Uma página de acessibilidade ou contato alternativo ("se tiver dificuldade, chame no WhatsApp ou mande áudio").

## Na minha voz
Antes de qualquer ajuste de estilo, troquem a fonte decorativa do texto corrido por uma legível, deem contraste às bordas e ao foco, e terminem o conteúdo que está entre colchetes: são essas três coisas que hoje afastam quem enxerga pouco ou lê com dificuldade.

## Perguntas que ficaram sem resposta
- A comissão é 20% fixo, "a partir de 20%" ou "[X%]"? E quando e como se recebe? A home e a `/revenda` dizem coisas diferentes.
- Precisa pagar pra começar? Tem pedido mínimo? Quanto tempo demora e como o produto chega? O FAQ responde "[Definir]".
- O catálogo mensal chega em PDF? Se sim, ele é acessível (texto selecionável, preços em texto e não só na imagem)? Vou mostrar ao cliente com leitor de tela, e o catálogo é a peça principal do negócio.
- Quem não tem e-mail consegue acessar o painel? O cadastro trata o e-mail como opcional, mas o login exige.
- Os textos do WhatsApp gerados pelo site (convite, link de senha) funcionam bem para quem usa o WhatsApp com leitor de tela e só ouve áudio?

### Contraste
Razões calculadas pela fórmula de luminância relativa do WCAG. AA exige 4,5:1 para texto normal, 3:1 para texto grande (24 px ou mais, ou 18,66 px em negrito) e 3:1 para componentes de interface.

| Par (texto/elemento sobre fundo) | Onde aparece | Razão | AA texto normal | AA texto grande / componente |
|---|---|---|---|---|
| Azul #00348f sobre creme #fef9ef | títulos, links, rótulos (home, `/revenda`) | 10,60 | passa | passa |
| Azul #00348f sobre branco #ffffff | painel, cartões, "Como funciona" | 11,12 | passa | passa |
| Creme #fef9ef sobre azul #00348f | faixa, seções azuis, menu ativo do painel | 10,60 | passa | passa |
| Branco #ffffff sobre azul #00348f | botões do painel | 11,12 | passa | passa |
| Azul-claro #d6e0f5 sobre azul #00348f | texto do bloco "Quanto você ganha" (home) | 8,39 | passa | passa |
| Laranja #ff8d0b sobre creme #fef9ef | números dos passos da `/revenda`, "!" do logo | 2,21 | **falha** | **falha** |
| Laranja #ff8d0b sobre branco | (se usado em texto) | 2,32 | **falha** | **falha** |
| Laranja #ff8d0b sobre azul #00348f | "ganha", "o presente que ninguém mais tem" | 4,80 | passa | passa |
| Laranja #ff8d0b sobre escuro #1f1f22 | "20%" e "R$ 20" na `/revenda` | 7,10 | passa | passa |
| Laranja-texto #d96f00 sobre creme | destaques em h2/h1 da home e do blog, "!" do painel | 3,22 | **falha** | passa (só em títulos grandes) |
| Laranja-texto #d96f00 sobre branco | comissão destacada no painel (44 px / 20 px negrito) | 3,37 | **falha** | passa |
| Laranja escuro #b85f00 sobre creme | "studio" do logo (16 px) | 4,28 | **falha** | passa |
| Tinta #1e1e24 sobre laranja #ff8d0b | botão principal da home e do painel | 7,16 | passa | passa |
| #1c1c1c sobre laranja #ff8d0b | botão da `/revenda` | 7,36 | passa | passa |
| Turquesa #17c3b2 sobre creme | contorno de foco da home e do blog, sublinhados | 2,11 | **falha** | **falha** |
| Turquesa #17c3b2 sobre branco | (se usado como foco no branco) | 2,21 | **falha** | **falha** |
| Turquesa #17c3b2 sobre azul | brilhos decorativos | 5,02 | passa | passa |
| #0b2b28 sobre turquesa #17c3b2 | selo "Catálogo novo todo mês", "EXCLUSIVA", aba Chinelos | 6,82 | passa | passa |
| Creme sobre turquesa #17c3b2 | (evitar: a vitrine troca para texto escuro) | 2,11 | **falha** | **falha** |
| Tinta-suave #3a3a44 sobre creme | parágrafos da home | 10,71 | passa | passa |
| Cinza #6b6457 sobre branco | textos secundários do painel | 5,86 | passa | passa |
| Cinza #6b6457 sobre creme | rodapé de `/entrar` | 5,58 | passa | passa |
| #3a3a44 sobre bege #f6ecd8 | selos do painel | 9,58 | passa | passa |
| #8a4b00 sobre #fff0d9 | status "novo" / "recebido" | 6,06 | passa | passa |
| #0b6b61 sobre #e6f7f5 | status "pronto" | 5,77 | passa | passa |
| #145c34 sobre #e3f6ec | status "entregue" / aviso de sucesso | 7,15 | passa | passa |
| #7a3d00 sobre #fff3e0 | aviso de erro | 7,67 | passa | passa |
| #a3271b sobre branco | botão "Apagar" | 7,33 | passa | passa |
| Branco sobre verde #1f9d55 | botão WhatsApp do painel (14 px) | 3,49 | **falha** | passa |
| #555 sobre creme | legenda "a genérica" (`/revenda`) | 7,10 (4,87 com opacidade 0,85) | passa | passa |
| #d8d4ca sobre #1f1f22 | nota de pagamento (`/revenda`) | 11,11 | passa | passa |
| #b8b3a8 sobre #2e2e36 | "a de esquina" (home) | 6,44 | passa | passa |
| #7a6a4e sobre #f1e7d3 | texto dos PhotoSlot "Foto: caneca" | 4,28 | **falha** | passa |
| #6e6b64 sobre #edebe6 | "Feliz Aniversário" da caneca desenhada (oculta do leitor de tela) | 4,46 | **falha** | passa |
| Borda #e6dcc7 sobre branco | campos do painel e de `/entrar` | 1,36 | n/a | **falha** |
| Borda #e4d9c2 sobre creme | campos da home | 1,33 | n/a | **falha** |
| Borda #aabbda (azul a 33%) sobre branco | campos da `/revenda` | 1,94 | n/a | **falha** |
| Tracejado #c9bfa8 sobre branco | cartão "Próximo mês" (decorativo) | 1,83 | n/a | falha (aceitável se decorativo) |
