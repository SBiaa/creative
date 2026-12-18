# Avaliação da plataforma !Creative: consolidado dos 15 perfis

Rodada de 18/12/2026. 15 avaliadores (6 especialistas de UX/UI, 3 revendedores, 2 clientes, 3 empresas e 1 pessoa da equipe) olharam o site público pelas capturas, pelo HTML do servidor local e pelo código, e o painel pela leitura das telas. Os relatórios individuais estão nesta pasta.

## Em uma frase

O painel do revendedor está mais maduro do que a vitrine. O que mais afasta as pessoas hoje são três coisas que nem são código: as respostas de negócio ainda entre colchetes, a falta de fotos com arte e o fato de o site só falar com quem quer revender.

## Notas médias por grupo

| Grupo | O que mais pesou |
|---|---|
| Especialistas UX/UI | Notas 4 a 7. Base técnica boa (semântica, estados, motion cuidadoso na /revenda), mas sem conteúdo real, com dois sistemas visuais paralelos e contraste fraco em bordas e foco. |
| Revendedores | Entendem a proposta (nota 8 da iniciante), mas não confiam (2 a 4) por causa do FAQ em branco. O painel tem notas de 5 a 7. |
| Clientes | Notas de 0 a 3. Quem quer comprar não acha caminho, preço nem prazo. |
| Empresas | Notas de 1 a 3. Não existe canal B2B, CNPJ nem orçamento. |
| Equipe | Notas de 3 a 7. Tudo é feito um item por vez e o painel não aguenta o pico de Natal. |

## 1. Problemas que apareceram em quase todos os perfis

| # | Problema | Quantos perfis | Onde | Tipo |
|---|---|---|---|---|
| A | **Placeholders à vista do público.** Home: "[X%] de comissão", "[REGRAS DA COMISSÃO]", "[R$ X]". FAQ da /revenda: "[Não, o cadastro é gratuito / explicar a taxa, se houver]", "[Definir]", "[X dias úteis…]", "[Entrega / retirada / envio…]". Repasse: "[Como e quando o revendedor recebe…]". | 15 de 15 | `src/lib/site.ts:4-7`, `src/app/revenda/page.tsx:49-56, 145` | Decisão de negócio + texto |
| B | **Comissão diferente em cada página.** "[X%] de comissão" na home, "a partir de 20% de lucro" e "no mínimo" na /revenda, e "uma vez por mês" no painel. | 10 | home, /revenda, painel | Decisão + texto |
| C | **Fotos.** A home tem 11 caixas "Foto: caneca" / "Capa do catálogo", e 15 das 17 fotos reais mostram o produto liso, sem arte. | 12 | `Hero.tsx`, `Produtos.tsx`, `Catalogos.tsx`, `Cadastro.tsx`, `public/revenda/` | Produção de fotos |
| D | **Botões "Ver catálogo" que levam ao formulário de cadastro.** | 11 | `Catalogos.tsx:35, 55, 80` | Código |
| E | **Ninguém sabe quem é a empresa.** Não há CNPJ, razão social, endereço, "quem somos", depoimentos, política de privacidade (/privacidade dá 404) nem política de troca. | 9 | rodapé e formulários | Conteúdo + código |
| F | **Duas portas de recrutamento** (home e /revenda), com formulários diferentes. A home não tem e-mail, não tem link para /revenda nem para "Entrar". | 8 | `page.tsx`, `Cadastro.tsx` | Decisão + código |
| G | **Links compartilhados sem prévia.** O site não tem nenhuma tag Open Graph, então o link colado no WhatsApp ou no Instagram chega sem imagem. | 4 | `src/app/layout.tsx`, `revenda/page.tsx` | Código |

## 2. Defeitos de código confirmados (eu conferi no código)

| # | Defeito | Onde | Risco |
|---|---|---|---|
| 1 | **O formulário da home perde cadastros sem avisar.** Ele abre o WhatsApp e mostra "recebido" antes de salvar, e o erro é engolido (`.catch(() => {})`). Um WhatsApp sem DDD faz o cadastro não chegar ao painel. | `src/components/Cadastro.tsx:21-25` | Perda de cadastros |
| 2 | **O pagamento de comissão pode gravar um valor diferente do confirmado.** O `window.prompt` mostra o valor carregado na tela, mas o servidor quita todos os pedidos entregues e não pagos naquele momento. Também não dá para estornar nem ver quais pedidos entraram. | `comissoes/Controles.tsx:45`, `comissoes/actions.ts:23-58` | Dinheiro errado |
| 3 | **"Marcar como entregue" não pede confirmação e não tem "voltar etapa".** A equipe também pode cancelar um pedido já entregue (com comissão ainda não paga) sem informar o motivo. O revendedor recebe e-mail, mas sem explicação. | `pedidos/[id]/MudarStatus.tsx`, `pedidos/actions.ts:86-107` | Comissão some ou aparece por engano |
| 4 | **"Recusar" cadastro age na hora**, ao lado de "Aprovar", sem confirmação. | `cadastros/Acoes.tsx:50-54` | Erro de clique |
| 5 | **O editor do blog não envia imagem pelo teclado** (`<input type="file" hidden>` dentro de label) e toda imagem sai com `alt=""`. | `painel/blog/Editor.tsx:55, 157-159, 270-272` | Acessibilidade |
| 6 | **Produto novo nasce inativo**, então some do novo pedido sem aviso. | `produtos/LinhaProduto.tsx:16, 51` | Coleção "sumida" |
| 7 | **Contraste abaixo do AA:** bordas de campo 1,3 a 1,9:1; foco turquesa na home 2,1:1; números laranja dos passos 2,2:1; botão WhatsApp do painel 3,5:1. | `globals.css:47-50`, `painel.css`, `revenda.css` | Acessibilidade |

Observação: o "0%" visto em algumas capturas de desktop é a animação do contador capturada no meio, não um defeito do site. Quem rola até ali vê 20%. Ainda assim, vale fazer o número partir de um valor alto.

## 3. O que falta, agrupado por tema

### Decisões de negócio (só a Bia pode responder, e destravam a maior parte do resto)
1. Precisa pagar para começar? Há taxa, meta ou pedido mínimo?
2. Prazo de produção (unidade e lote) e forma de entrega (onde, quem entrega, frete).
3. Caminho do dinheiro: o cliente paga a quem? O "total do pedido" é o preço ao cliente? Em que dia e por qual meio a comissão cai?
4. A comissão é 20% fixo ou "a partir de 20%"? O que faz subir?
5. Dados da empresa: CNPJ, razão social, cidade, se emite nota fiscal.
6. Vende direto para cliente final, empresa e loja, ou só via revendedor?

### Site público
- Uma única porta de recrutamento (/revenda) e uma home que também atenda quem quer **comprar** (WhatsApp com mensagem pronta, "fale com uma revendedora", preço "a partir de").
- Uma seção "Para empresas e eventos" com formulário de orçamento (CNPJ, quantidade, data, logo).
- Rodapé institucional, "Quem somos", política de privacidade (LGPD) e depoimentos.
- Prévia real do catálogo do mês (página pública com link compartilhável).
- Open Graph (imagem 1200×630) em todas as páginas.
- Botão fixo de WhatsApp/cadastro no celular depois do topo da /revenda.
- Confirmação do cadastro que diga o próximo passo e o prazo de resposta.

### Painel do revendedor
- Primeiro acesso guiado (baixar catálogo → divulgar → primeiro pedido → cadastrar Pix).
- "Catálogo do mês" em destaque no menu ou no início, com botão "Mandar no WhatsApp".
- "Minha conta" com chave Pix, WhatsApp e troca de senha.
- Pedido com data de entrega, lista de nomes (uma por linha ou planilha), anexo de arte e etapa "aprovar arte".
- Editar pedido enquanto está "Recebido".
- Celular: menu compacto ou barra inferior, pedidos em cartões em vez de tabela.
- Kit de divulgação com miniaturas, formato (story/feed) e legenda para copiar; link pessoal da revendedora.

### Painel da equipe
- Busca e filtros em pedidos (cliente, revendedora, período), ação em lote de status, tela "Produção do dia" com itens somados, imprimir/exportar.
- A equipe poder lançar pedido em nome de uma revendedora (pedidos que chegam por áudio no WhatsApp).
- Fechamento de comissão por mês, com a lista de pedidos, o valor travado no que foi visto e estorno.
- Foto do produto, ações por coleção, produto novo ativo por padrão.
- Aviso que também vai por e-mail; editar aviso e arquivo; equipe iniciar conversa.

### Design e consistência
- Um `tokens.css` compartilhado e componentes únicos (Button, Field, Status, Alert): hoje são três sistemas (home, /revenda e painel).
- Texto corrido numa sans legível (Chelsea Market fica só no display), painel e /entrar com a mesma voz da marca.
- Sessão de fotos com arte aplicada, em fundo e luz padronizados.
- Trocar os filtros SVG das bordas "rasgadas" por imagem (desempenho em Android simples).

## 4. Ordem sugerida

| Fase | O quê | Por quê |
|---|---|---|
| **0. Antes de divulgar** (conteúdo) | Responder as decisões de negócio, preencher todos os colchetes, CNPJ no rodapé, política de privacidade, esconder os blocos sem foto ou usar as fotos que já existem. | É o que 15 de 15 apontaram, e quase tudo é texto. |
| **1. Correções rápidas** (código, poucas horas) | Formulário da home (reusar `FormCadastro`), botões "Ver catálogo", Open Graph, botão fixo de WhatsApp no celular, contraste de bordas/foco/WhatsApp, confirmação no "entregue" e no "recusar", produto novo ativo, link "Entrar" no topo. | São defeitos com risco real e baixo custo. |
| **2. Pagamento de comissão seguro** | Pagar exatamente os pedidos vistos, mostrar a lista antes de confirmar, estorno, fechamento por mês, chave Pix do revendedor. | Envolve dinheiro: hoje pode gravar valor errado sem volta. |
| **3. Operação no pico** | Busca, lote, produção do dia, impressão/CSV, equipe lançar pedido, data de entrega. | Natal e Dia das Mães. |
| **4. Revendedor ativo** | Primeiro acesso guiado, catálogo em destaque e compartilhável, kit de divulgação, painel no celular, pedido com nomes e aprovação de arte. | Converte cadastro em venda. |
| **5. Novos públicos** | Página para empresas/eventos com orçamento, caminho de compra para cliente final, condição para lojista. | Abre receita nova, mas depende das decisões de negócio. |
| **6. Design system e fotos** | Tokens, componentes únicos, nova fonte de texto, sessão de fotos. | Dá base para tudo acima não divergir de novo. |
