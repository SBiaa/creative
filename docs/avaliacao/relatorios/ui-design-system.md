# UI design system (Bruna Seki) — avaliação

**Quem sou:** Bruna Seki, 36 anos, product designer. Já montei design systems em fintech e SaaS e leio CSS como inventário.
**O que eu tentei fazer:**
- ✅ Inventariar tokens (cores, fontes, tamanhos, raios, sombras, breakpoints) em `globals.css`, `revenda.css`, `painel.css`, `blog.css` e `post.css`
- ✅ Contar valores soltos (hex/px) e estilos inline (`style={{…}}`) por arquivo
- ✅ Comparar botões, campos, cards, badges, avisos e estados vazios entre home, /revenda, blog e painel
- ⚠️ Cobrir estados (hover, foco, ativo, desabilitado, carregando, erro, sucesso): no site vi pelas capturas, no painel só pelo código, porque ele exige login
- ⚠️ Avaliar densidade, tabelas e formulários longos do painel (novo pedido, produtos, editor do blog), também só lendo o JSX

## Resumo
Na verdade são **três design systems e meio** que dividem uma paleta: a home (`globals.css`, sem prefixo, BEM em inglês), a landing /revenda (`.rv-*`, que redeclara os mesmos tokens com outro nome), o painel (`.pn-*`, BEM em português, fonte de sistema) e o blog (`.cartao-post`, `.blog__*`, sem prefixo). A marca está bem resolvida: azul, laranja, teal e creme, com Caveat Brush nos títulos, e o painel tem a base mais saudável (tokens locais, estados de status, `:active`, hover só com mouse). O que pesa é que nada é compartilhado de fato. Existem três botões, três campos, três estilos de foco, três `sr-only`, três logos e ~55 hex distintos. As cores de status estão repetidas literalmente em 4 blocos, e mais de 100 estilos inline cuidam de layout que deveria ser classe utilitária. Para crescer (loja do cliente final, mais telas no painel), vale consolidar antes de construir mais.

## Notas (0 a 10)
- **Tokens: 4.** Há 11 variáveis em `:root`, mas `/revenda` duplica 6 delas com outro nome (e duas com outro valor) e ~45 hex vivem fora de variável, inclusive todas as cores de status.
- **Consistência de componentes: 4.** Botão, campo, logo, card e foco têm uma implementação por área, com alturas, bordas e raios diferentes. O CTA primário do header é azul na home e laranja na /revenda.
- **Cobertura de estados: 5.** O painel tem `:active`, `:disabled`, carregando ("Salvando…") e sucesso. Falta erro de verdade (o erro usa a mesma cor laranja de "atenção"), falta estado de erro por campo e falta `error.tsx`/`loading.tsx`. O `:disabled` usa o cursor `progress` até quando nada está carregando.
- **Espaçamento e grid: 5.** São 26 valores de `gap` e mais de 50 combinações de `padding`, sem escala. O ritmo visual funciona nas capturas, mas por ajuste manual, não por sistema. Os breakpoints são três (560, 700 e 720).
- **Tipografia de interface: 6.** O par Caveat Brush + Chelsea Market + Special Elite tem personalidade, e o painel acertou ao usar fonte de sistema no corpo. Mas existem ~35 tamanhos de fonte, e os valores em dinheiro do painel saem em fonte manuscrita, que não tem algarismos tabulares.
- **Manutenibilidade: 5.** Os prefixos `.rv-`/`.pn-` evitam colisão, mas o idioma das classes é misturado, `painel.css` cresce por "Fase 2/3/4" em vez de por componente, e `ui.tsx` não tem nenhum componente de interface (só Sparkle, PhotoSlot e Polaroid).

## O que funciona
- A paleta-núcleo é curta e reconhecível (`--blue #00348f`, `--orange #ff8d0b`, `--teal #17c3b2`, `--cream #fef9ef`, `--ink`). Nas capturas a marca é coesa do header ao rodapé.
- O `--orange-text #d96f00` existe separado do laranja de fundo, o que mostra preocupação com contraste.
- O painel tem um bom vocabulário: `.pn-card`, `.pn-btn` com variantes, `.pn-campo`, `.pn-status--*`, `.pn-filtros` com contagem, `.pn-tabela .num` com `tabular-nums`, `.pn-vazio` e `.pn-linha-tempo` no pedido.
- Hover só com `@media (hover: hover) and (pointer: fine)` no painel, na /revenda e no blog, `:active` com `scale(0.97)` e `prefers-reduced-motion` tratado em todas as folhas.
- Os textos de carregamento nos botões ("Entrando…", "Salvando…", "Enviando…") e o `role="alert"`/`role="status"` nos avisos.
- O `.post-corpo` é o mesmo no blog público, no painel e dentro do editor. É um ótimo exemplo de componente compartilhado.
- A tela /entrar é limpa e bem hierarquizada (captura `entrar-desktop.png`).

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | alto | `src/app/revenda/revenda.css:4-10` vs `src/app/globals.css:1-17` | A /revenda redeclara a paleta como `--rv-blue`, `--rv-orange`, `--rv-teal` e `--rv-cream` (mesmos valores) e cria `--rv-ink #1f2433` e `--rv-dark #1f1f22`, que divergem de `--ink #1e1e24`. | Mudar o azul da marca exige editar dois lugares, e os três "pretos" já são diferentes. | Apagar os `--rv-*` de cor e usar os tokens globais. Manter um só `--ink` e, se precisar, um `--ink-deep`. |
| 2 | alto | `painel.css:273-276, 371-375, 433, 459-461, 484-485, 197` | As cores de status são hex literais repetidos: `#e3f6ec` 6×, `#145c34` 5×, `#fff0d9`/`#8a4b00` 4×, `#f1eeea`/`#6b6457` 4–5×. | Os mesmos quatro significados (novo, em andamento, ok, neutro) estão espalhados em 5 famílias de status. Um ajuste de contraste vira caça ao tesouro. | Criar tokens semânticos `--status-info/-warn/-ok/-neutral` (fundo e texto) e mapear todas as `.pn-status--*` para eles. |
| 3 | alto | `painel.css:190-197`, usado em `FormEntrar.tsx`, `NovoPedido.tsx:137`, `LinhaProduto.tsx` | O erro (`role="alert"`) usa `.pn-aviso`, com fundo laranja-claro e texto marrom, igual a "atenção". Não existe vermelho de erro. O único vermelho é `#a3271b` em `.pn-btn--perigo`. | Na tela, "e-mail ou senha não conferem" tem o mesmo peso visual de um lembrete. | Criar `.pn-aviso--erro` com token `--danger` e reservar o laranja para "atenção". |
| 4 | alto | `painel.css:154` `.pn-btn--whats` | Texto branco 14px sobre `#1f9d55` dá contraste ≈ 3,5:1, abaixo de 4,5:1 (AA). | É o botão "Falar com…" em cadastros, pedidos e mensagens, ou seja, a ação mais usada pela equipe. | Escurecer para ~`#17804a` (≥4,5:1) e usar o hover atual `#18834a` → `#126b3d`. |
| 5 | alto | `globals.css:47-50` | O foco global é `outline 3px var(--teal)`. Teal sobre creme dá ≈ 2,1:1, abaixo do mínimo de 3:1 para indicador de foco. | Quem navega por teclado na home e no blog quase não vê onde está. O painel (azul) e a /revenda (`currentColor`) resolveram cada um do seu jeito. | Um token `--focus-ring` (azul em fundo claro e creme em fundo escuro), aplicado igual nas três áreas. |
| 6 | médio | `globals.css:101`, `revenda.css:42`, `painel.css:130` | Três botões: `.btn` (56px, 18px, sem `:active`, hover sem media query), `.rv-btn` (44px + padding variável por contexto: 12/24, 16/32, 16/24) e `.pn-btn` (40px, 14px). | Mesma marca, três alturas, três tipografias e três comportamentos de toque. O `.btn--outline` não muda nada no hover além de subir. | Um `.btn` base com tamanhos `--sm/--md/--lg` e variantes `primary` (laranja), `secondary` (azul), `outline`, `ghost`, `danger` e `whatsapp`. |
| 7 | médio | `Header.tsx` (`.nav__cta`, `globals.css:222`) vs `revenda/page.tsx:68` | O CTA do header é azul na home e no blog e laranja na /revenda. No hero da home, o primário é laranja. | Na home, a cor do "botão principal" muda entre o topo e o hero. | Definir: primário = laranja, em todo lugar. |
| 8 | médio | `MudarStatus.tsx` (`perigo` → `pn-btn--linha`) vs `Editor.tsx:203` (`pn-btn--linha pn-btn--perigo`) | "Cancelar pedido" e "Reabrir pedido" com `perigo` ficam iguais a um botão secundário neutro. Só o "Excluir" do blog fica vermelho. | Uma ação destrutiva sem cor de perigo é um clique arriscado para a equipe. | `perigo` sempre aplica `--danger`. "Reabrir" não é perigo, pode ser `linha`. |
| 9 | médio | `painel.css:147` e `LinhaProduto.tsx` | `.pn-btn:disabled` usa `cursor: progress`, mas o botão "Salvo" fica desabilitado quando apenas não há mudança. | O cursor diz "carregando" quando nada está carregando. | `cursor: not-allowed` no `:disabled` e `[aria-busy="true"]` com `progress` só durante o envio. |
| 10 | médio | `painel.css:136`, `comissoes/Controles.tsx:24,28` | `.pn-btn` tem 40px de altura e, em comissões, campo e botão caem para 36px via inline. Nos campos é 44px. | Altura desigual entre campo e botão na mesma linha, e alvo de toque menor que 44px no celular do revendedor. | `--control-h: 44px` (e `--control-h-sm: 36px` só para tabela densa, como variante declarada). |
| 11 | médio | `src/app/painel/**` | Não existe `error.tsx`, `loading.tsx` nem `not-found.tsx`. O carregamento é um `<p className="pn-vazio">Carregando…</p>` em cada página. | Erro no banco mostra a tela genérica do framework, fora da marca. O carregamento é só texto e o layout pula. | Um `loading.tsx` com skeleton de `.pn-card` e um `error.tsx` com `.pn-vazio` + botão "tentar de novo". |
| 12 | médio | Campos (`.field`, `.rv-field`, `.pn-campo`) | Não há estado de erro por campo (`aria-invalid`, borda de erro, mensagem sob o campo). O erro aparece só num aviso solto no fim do form. | No novo pedido, com várias linhas de itens, não dá para saber qual campo falhou. | Um `.campo--erro` + `aria-invalid` + `aria-describedby` com a mensagem. |
| 13 | médio | `.pn-num` (`painel.css:101`), usado para valores em R$ | Os números de dinheiro saem em Caveat Brush. `tabular-nums` não tem efeito numa fonte manuscrita sem figuras tabulares. | Nos cartões "comissão a receber", os valores não alinham e são menos legíveis que no resto do painel. | Manter Caveat nos títulos e usar a fonte de sistema 600 com `tabular-nums` para valores. |
| 14 | médio | `--orange-text #d96f00` em texto pequeno: `NovoPedido.tsx:132` (15px), `pedidos/[id]/page.tsx:149` (22px) | ≈ 3,2:1 sobre creme ou branco, que só passa para texto grande. | A comissão é a informação mais importante para o revendedor e está no limite de leitura. | Usar `--orange-text` só ≥24px. Para texto corrido, um `--orange-ink ~#a85400` (≥4,5:1). |
| 15 | médio | Inline: `revenda/page.tsx` 21×, `PorQue.tsx` 13×, `VitrineProdutos.tsx` 8×, `NovoPedido.tsx` 8×, `Hero.tsx` 7×, `pedidos/[id]` 7×, ~33 arquivos no total | No painel, ~70% dos inline são `display:grid; gap:N` e `justifySelf`. No site, são hex de cor (`#ff8d0b` 5× só na /revenda). | Layout fora do CSS não aparece no inventário e não segue escala. | Utilitárias `.stack` (`gap` por token: `--s-1…--s-6`) e `.cluster`, mais `.pn-card--stack`. Trocar hex inline por `var(--orange)`. |
| 16 | baixo | `globals.css:899`, `painel.css:319`, `revenda.css:794` | Há três classes de "só leitor de tela" (`.sr-only`, `.pn-sr`, `.rv-sr`) e duas curvas de easing idênticas (`--pn-ease`, `--rv-ease-out`). O blog repete o mesmo `cubic-bezier` literal. | Duplicação pura. | Uma de cada em `globals.css` (`.sr-only`, `--ease-out`). |
| 17 | baixo | `.logo` (`globals.css:181`), `.rv-logo` (`revenda.css:85`), `.pn-marca` (`painel.css:28`) | Três logos: tamanhos 38/40px, 44px e 26px, e o "!" ora `--orange`, ora `#ff8d0b` inline, ora `--orange-text`. | A marca é o componente mais repetido e não é um componente. | Um `<Logo size="sm|md|lg" tone="light|dark" />`. |
| 18 | baixo | `globals.css:809-812` | `.field input:focus { outline: none }` troca o foco por uma borda de 2px azul. | É o único campo do sistema sem anel de foco. | Usar o mesmo anel de `.pn-campo` e `.rv-field`. |
| 19 | baixo | Nomenclatura | Uma parte das classes está em inglês BEM (`.hero__text`, `.btn--orange`), outra em português BEM (`.pn-item__acoes`, `.pn-btn--laranja`), e o blog não tem prefixo (`.cartao-post`). Sobra o `.pn-breve`, que não é usado em nenhum `.tsx`. `painel.css` está organizado por "Fase 2/3/4". | Fica difícil achar e reutilizar. | Escolher um idioma, organizar a folha por componente (botão, campo, card, status, tabela) e remover o que não é usado. |
| 20 | baixo | Breakpoints 560 / 700 / 720 (`globals.css:866`, `revenda.css:690`, `painel.css:304,479,562`) | São três cortes próximos, que não conversam. | Entre 700 e 720px o painel fica meio móvel, meio desktop. | Dois tokens: `--bp-sm: 600px` e `--bp-md: 900px`. |

## O que falta
1. **Uma camada de tokens compartilhada** (`tokens.css`) importada por home, /revenda, blog e painel, com cores semânticas: `--danger`, `--success`, `--warning`, `--info`, `--focus-ring`.
2. **Componentes React de interface** em `ui.tsx`: `Button`, `Field` (com erro), `Badge/Status`, `Alert`, `Card`, `EmptyState`, `Logo`. Hoje o `ui.tsx` só tem os enfeites.
3. **Estado de erro de campo** e **variante de erro do aviso**.
4. **`loading.tsx` / `error.tsx` / `not-found.tsx`** do painel, com a cara da marca.
5. **Escala de espaçamento e de tipografia** documentada (ver proposta abaixo).
6. **Variante densa de tabela** para a equipe (Pedidos com até 300 linhas) e cabeçalho fixo nas tabelas longas.
7. **Página de referência** interna (pode ser `/painel/estilo`, só para a equipe) mostrando cada componente em cada estado.

## Inventário

### Cores (hex em `.css`, `.tsx` e `.ts` de `src/`; `rgba` à parte)
| Valor | Vezes | Onde aparece | Sugestão de token |
|---|---|---|---|
| `#00348f` | 26 (+3 com alpha: `33`, `40`, `55`) | todo lugar, inclusive inline na /revenda e no Hero | `--blue` (já existe: usar sempre) |
| `#ff8d0b` | 15 | /revenda inline, PorQue, Hero, VitrineProdutos | `--orange` |
| `#fef9ef` | 11 | inline na /revenda e na Vitrine | `--cream` |
| `#17c3b2` | 9 | Sparkles, Vitrine | `--teal` |
| `#ffffff` / `#fff` | 12 | | `--white` |
| `#e3f6ec` / `#145c34` | 6 / 5 | status ok, aviso ok, link | `--ok-bg` / `--ok-fg` |
| `#fff0d9` / `#8a4b00` | 4 / 4 | status novo/recebido/aberta, selo novo | `--warn-bg` / `--warn-fg` |
| `#f1eeea` / `#6b6457` | 4 / 5 | status recusado/cancelado/fechada/rascunho, `--pn-muted` | `--neutral-bg` / `--text-muted` |
| `#e1ebff` + `#00348f` | 2 | status contatado/em produção | `--info-bg` / `--blue` |
| `#e6f7f5` / `#0b6b61` | 1 / 1 | status pronto | `--teal-bg` / `--teal-ink` |
| `#fff3e0` / `#7a3d00` | 1 / 1 | `.pn-aviso` | fundir com `--warn-*` |
| `#a3271b` | 1 | `.pn-btn--perigo` | `--danger` |
| `#1f9d55` / `#18834a` | 1 / 1 | botão WhatsApp | `--whatsapp` / `--whatsapp-hover` (escurecer) |
| `#002566` | 2 | hover de link e de `.pn-btn` | `--blue-hover` |
| `#f07f00` | 1 | hover laranja | `--orange-hover` |
| `#d96f00`, `#b85f00`, `#c96a00` | 1 cada | `--orange-text`, `.logo__tag`, contorno do número do passo | um único `--orange-ink` |
| `#1e1e24`, `#1f2433`, `#1f1f22`, `#1c1c1c`, `#2b2b2b` | 1–3 cada | `--ink`, `--rv-ink`, `--rv-dark`, texto do `.rv-btn` | `--ink` + `--ink-deep` (2, não 5) |
| `#3a3a44`, `#2e2e36`, `#555`, `#6b6b6b`, `#6e6b64` | 1–2 cada | textos secundários e card "genérico" | `--ink-soft` + `--text-muted` |
| `#e4d9c2`, `#e6dcc7`, `#d9d4c8`, `#c9bfa8`, `#edebe6`, `#b8b3a8` | 1–2 cada | `--sand`, `--pn-line`, bordas tracejadas, PorQue | `--line` + `--line-strong` |
| `#f6ecd8`, `#fbf4e9`, `#d8d4ca` | 1 cada | `--cream-deep` e variações | `--cream-deep` |
| `#f1e7d3`/`#7a6a4e`, `#e3e9f5`/`#3d5590`, `#ddf4f1`/`#1c6b63`, `#ffe3c2` | 1–4 cada | PhotoSlots (placeholders) e blob da /revenda | `--placeholder-*`: vão sumir com as fotos reais |
| `#6e8bc9`, `#1d4ba0`, `#d6e0f5` | 1–4 | borda tracejada em Ganhos, `--blue-soft` | `--blue-soft` + `--blue-line` |
| `#0b2b28` | 3 | texto sobre teal | `--teal-ink` |

**Total:** ~55 hex distintos (fora `email.ts`, que precisa de hex por ser e-mail). Só 11 viraram variável global, e o resto aparece solto em 10 arquivos `.tsx`. Há 15 `rgba()` diferentes para sombras e transparências.

### Tamanhos de fonte (CSS + inline)
| Faixa | Valores encontrados | Vezes | Sugestão |
|---|---|---|---|
| Legenda | 12, 13 | 5 + 7 | `--fs-xs: 13px` |
| Interface/pequeno | 14, 15 | 18 + 15 (+5 inline de 15) | `--fs-sm: 14px` (fundir o 15) |
| Corpo | 16, 17, 18, 19 | 15 + 2 + 9 + 2 | `--fs-md: 16px`, `--fs-lg: 18px` |
| Destaque | 20, 21, 22, 24 | 7 + 2 + 1 + 1 (+3 inline) | `--fs-xl: 20px`, `--fs-2xl: 24px` |
| Título manuscrito | 26, 28, 30, 32, 34, 36, 38, 40, 44, 48, 58 | 1–3 cada | `--fs-h3: 28px`, `--fs-h2: clamp(36px, 4vw, 56px)` |
| Display | 72, 84, e 10 `clamp()` diferentes | 1 cada | `--fs-h1: clamp(44px, 6vw, 78px)`, `--fs-display: clamp(96px, 20vw, 140px)` |

**Total:** ~35 valores fixos + 10 `clamp()` → proposta de **9 passos**.

### Espaçamentos (`gap`)
| Valor | Vezes |
|---|---|
| 16px | 18 |
| 10px | 17 |
| 8px, 12px | 10 cada |
| 14px | 8 (+ ~10 inline) |
| 24px | 6 |
| 6px, 40px, 28px | 5 cada |
| 4px, 48px, 18px | 4 cada |
| 20px | 3 |
| 2px, 22px, 32px, 36px, 44px, 56px | 1–2 cada |

**Total:** 26 valores de `gap`, mais de 50 combinações de `padding` e paddings de seção soltos (40/88/96/104/150). Escala proposta: **4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96**.

### Raios
| Valor | Vezes | Sugestão |
|---|---|---|
| 999px | 15 | `--r-pill` |
| 50% | 5 (+1 inline) | `--r-round` |
| 6px, 8px | 3 + 1 | `--r-xs: 6px` |
| 10px, 12px, 14px | 4 + 4 + 1 | `--r-sm: 12px` (campos) |
| 16px, 18px, 20px, 22px | 2 + 1 + 4 + 1 | `--r-md: 16px` (cards do painel) |
| 24px, 28px, 32px | 6 + 2 + 1 | `--r-lg: 24px` (cards do site) |
| assimétricos (`6px 18px 18px 6px`, `18px 18px 6px 18px`, `0 34px 34px 0`…) | 6 | deliberados (capa de catálogo, balão de chat, caneca). Manter como exceção nomeada. |

**Total:** 17 valores simétricos → **6 tokens**.

### Sombras
10 sombras diferentes, e só duas se repetem (`0 30px 60px rgba(0,0,0,.25)` 2×). Há dois idiomas: a sombra "chapada" com `var(--sand)` (8px 10px 0 / 0 6px 0), que é bem a cara da marca, e as sombras difusas tingidas de azul. Sugestão: `--shadow-flat`, `--shadow-sm`, `--shadow-lg`.

### Breakpoints
`560px` (1×), `700px` (4×), `720px` (2×), e mais `hover` e `reduced-motion`. Sugestão: `600` e `900`.

### Fontes
Caveat Brush (`--font-hand`) para títulos, Chelsea Market (`--font-chelsea`) para o corpo do site, Special Elite (`--font-mono`) para etiquetas e fonte de sistema (`--pn-sans`) no corpo do painel. É coerente, com uma correção: valores numéricos do painel em sans com `tabular-nums`.

## Proposta enxuta de tokens
```css
:root {
  /* marca */
  --blue: #00348f;   --blue-hover: #002566;  --blue-soft: #d6e0f5;
  --orange: #ff8d0b; --orange-hover: #f07f00; --orange-ink: #a85400; /* texto ≥4,5:1 */
  --teal: #17c3b2;   --teal-ink: #0b2b28;
  --cream: #fef9ef;  --cream-deep: #f6ecd8;  --white: #fff;
  --ink: #1e1e24;    --ink-deep: #1f1f22;    --ink-soft: #3a3a44; --text-muted: #6b6457;
  --line: #e6dcc7;   --line-strong: #c9bfa8;

  /* semânticas */
  --ok-bg: #e3f6ec;      --ok-fg: #145c34;
  --warn-bg: #fff0d9;    --warn-fg: #8a4b00;
  --info-bg: #e1ebff;    --info-fg: var(--blue);
  --neutral-bg: #f1eeea; --neutral-fg: var(--text-muted);
  --danger: #a3271b;     --danger-bg: #fdecea;
  --whatsapp: #17804a;
  --focus-ring: var(--blue);

  /* tipo */
  --fs-xs: 13px; --fs-sm: 14px; --fs-md: 16px; --fs-lg: 18px; --fs-xl: 20px; --fs-2xl: 24px;
  --fs-h3: 28px; --fs-h2: clamp(36px, 4vw, 56px); --fs-h1: clamp(44px, 6vw, 78px);

  /* espaço */
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px; --s-6: 32px; --s-7: 48px; --s-8: 64px; --s-9: 96px;

  /* forma */
  --r-xs: 6px; --r-sm: 12px; --r-md: 16px; --r-lg: 24px; --r-pill: 999px;
  --shadow-flat: 0 6px 0 var(--cream-deep);
  --shadow-sm: 0 12px 30px -18px rgb(0 52 143 / .35);
  --shadow-lg: 0 30px 60px rgb(0 0 0 / .25);

  /* controle e movimento */
  --control-h: 44px; --control-h-sm: 36px;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
}
```
Com isso, `.rv-*` e `.pn-*` param de declarar cor, `.pn-status--*` passa a apontar para as 5 semânticas, e os botões viram um só componente com variantes.

## Na minha voz
Antes de desenhar a próxima tela, extraiam um `tokens.css` com as semânticas de status e de erro, e um `Button`, um `Field` e um `Status` compartilhados entre site e painel. Hoje cada área reinventa os mesmos quatro componentes, e é isso que vai doer quando a loja do cliente final chegar.

## Perguntas que ficaram sem resposta
- A diferença entre o creme/Chelsea do site e a fonte de sistema do painel é intencional (ferramenta × vitrine) ou só histórica? Muda se o painel deve herdar os botões do site ou o contrário.
- Existe um arquivo de design (o "canvas" citado em `revenda.css:1`) que seja a fonte da verdade dos tokens? Se existe, os valores do código batem com ele?
- O verde do WhatsApp precisa seguir a cor oficial da marca WhatsApp ou pode ser escurecido para passar contraste?
- Quantas linhas uma tabela de pedidos da equipe costuma ter? Isso decide se vale uma variante densa (36px) declarada como token.
- O "20%" da /revenda e o "[X%]" da home vêm do mesmo lugar? O módulo de ganhos está desenhado duas vezes (`.earn` e `.rv-earn`) e mostra valores diferentes.
