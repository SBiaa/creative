# Loja parceira (Fernanda Kato) — avaliação

**Quem sou:** Fernanda, 44 anos, dona de papelaria e loja de presentes com CNPJ num shopping de bairro em Santo André. Hoje compro caneca branca e mando sublimar fora.
**O que eu tentei fazer:**
- Ver se o modelo de "revendedor com comissão" serve para uma loja com CNPJ e estoque — ❌ não consegui: o site só fala com pessoa física que vende para amigos.
- Achar preço de atacado, pedido mínimo, pronta-entrega, exclusividade, material de vitrine e consignação — ❌ não consegui: nada disso aparece, e o pedido mínimo está como "[Definir]".
- Ver se o painel de revendedor dá para tocar os pedidos da loja (vários clientes, balcão, reposição) — ⚠️ com dificuldade: dá para lançar pedido por cliente, mas não existe pedido para a própria loja nem reposição.
- Achar como falar com alguém do comercial — ⚠️ com dificuldade: só tem o mesmo WhatsApp de todo mundo, nenhum contato para lojista ou empresa.

## Resumo
O produto me interessa: arte exclusiva é exatamente o que me falta para sair da caneca branca que todo mundo tem. Mas o site inteiro foi feito para quem vende para a família pelo WhatsApp, e em nenhum momento ele fala com uma loja. Não achei preço de atacado, pedido mínimo, prazo, nota fiscal nem nada sobre ter produto na prateleira. A FAQ ainda diz "Não. Você vende pelo catálogo e a gente produz por encomenda", e isso me diz que não tem pronta-entrega. Do jeito que está, eu mandaria um "oi" no WhatsApp só por curiosidade, mas não fecharia nada sem uma conversa comercial à parte.

## Notas (0 a 10)
- **Modelo serve para loja?** 2: comissão de 20% sobre encomenda é modelo de revendedora de catálogo. Não fala de comprar para revender com margem, de estoque nem de CNPJ.
- **Informação comercial:** 2: a /revenda mostra só o percentual de lucro. Pedido mínimo, prazo e forma de entrega estão entre colchetes, e a home ainda mostra "[X%]".
- **Painel serve para loja:** 4: lançar pedido com vários itens e acompanhar o status é útil. Mas é tudo "um pedido = um cliente", sem compra para a loja, sem reposição e sem dado de nota.
- **Canal comercial:** 3: tem WhatsApp e Instagram visíveis, mas nenhum canal para empresa ou lojista, e o formulário pede "Onde você mora?", não o nome da loja.

## O que funciona
- A proposta "presente que ninguém mais tem" conversa direto com o meu problema de produto igual ao do concorrente (/revenda, bloco "Você não vende caneca").
- A vitrine de modelos na /revenda (Clássica, De chopp, Com colher, Coração, De alumínio) mostra a variedade de um jeito bonito.
- O exemplo "Vendeu R$ 100, R$ 20 ficam com você" é claro, pelo menos para quem é revendedora (`src/app/revenda/page.tsx:140`).
- WhatsApp e Instagram aparecem no rodapé de todas as páginas.
- O painel tem filtro por status dos pedidos (Em andamento, Pronto, Entregue…) e mostra a comissão "a caminho / a receber / já recebido", o que dá previsibilidade (`src/app/painel/pedidos/page.tsx:79`, `src/app/painel/comissoes/page.tsx:105`).
- A área de Arquivos promete "Catálogo do mês e artes prontas para divulgar" (`src/app/painel/arquivos/page.tsx:37`), que é o começo de um material de divulgação.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/` e `/revenda`, o site todo | Não existe nenhuma menção a lojista, atacado, CNPJ ou parceria com loja física. | Saio achando que não sou o público e vou embora. | Criar um bloco "Tem loja? Fale com o comercial" com condições próprias. |
| 2 | crítico | `/revenda`, FAQ (`src/app/revenda/page.tsx:51`) | "Tem pedido mínimo?" responde "[Definir]". | Pedido mínimo é a primeira coisa que eu pergunto a um fornecedor. Ver um placeholder me tira a confiança. | Preencher, e ter uma resposta específica para lojista. |
| 3 | crítico | `/revenda`, FAQ (`src/app/revenda/page.tsx:53-55`) | O prazo de produção ("[X dias úteis…]") e a entrega ("[Entrega / retirada / envio…]") estão em branco, e "Preciso ter estoque?" responde que tudo é por encomenda. | Sem prazo e sem pronta-entrega eu não consigo planejar Dia das Mães nem Natal na vitrine. | Informar o prazo real e dizer se existe uma linha de pronta-entrega ou lote mínimo para estoque. |
| 4 | alto | Home, Hero, "Ganhos" e "Como funciona" (`src/lib/site.ts:4-7`) | A home mostra "[X%] de comissão", "[REGRAS DA COMISSÃO]" e "Ex.: vendeu [R$ 500]… recebe [R$ X]". | Parece site inacabado. Como empresária, eu desconfio do fornecedor. | Preencher, ou esconder até ter o número. |
| 5 | alto | Home x /revenda | A home fala em "comissão [X%]" e a /revenda em "20% de lucro por pedido". | Comissão e lucro não são a mesma coisa para mim: não sei se compro e revendo ou se só indico. | Usar um termo só e explicar quem fatura para o cliente final. |
| 6 | alto | `/revenda` e home, nenhum preço | Não aparece preço nenhum, nem de varejo nem de atacado. | Sem preço de custo não consigo calcular a margem contra a caneca branca com sublimação que faço hoje. | Publicar uma tabela para lojista (ou entregar após o cadastro) com faixas por quantidade. |
| 7 | alto | Formulário da /revenda (`src/components/revenda/FormCadastro.tsx:46-60`) e da home | Pede só nome, WhatsApp, "Onde você mora?" e e-mail. Não há campo para empresa, CNPJ nem "sou loja". | Vou ser tratada como revendedora pessoa física e receber o catálogo do mês, não uma proposta. | Ter a opção "Sou loja / empresa" com nome da loja, CNPJ e cidade da loja. |
| 8 | alto | Painel, novo pedido (`src/app/painel/pedidos/novo/NovoPedido.tsx:37-43`) | Todo pedido exige "Nome do cliente". O preço é o de catálogo e o retorno é a comissão. | Para repor a prateleira eu não tenho cliente: o cliente sou eu. E preciso do preço de compra, não da comissão. | Ter um tipo de pedido "reposição da loja", com preço de atacado e dados para nota. |
| 9 | médio | Painel, pedidos e comissões | Não aparece nada sobre nota fiscal, boleto ou faturamento para CNPJ. | Sem nota eu não consigo dar entrada no estoque nem vender com cupom. | Mostrar se emite NF e permitir baixar a nota pelo pedido. |
| 10 | médio | Home, "Folheie os catálogos" (`src/components/Catalogos.tsx:35` e `:55`) | "Ver catálogo empresas" leva ao formulário de cadastro, não a um catálogo. | Eu clico querendo ver os produtos e caio num cadastro. Sinto que me pediram dado antes de mostrar o produto. | Abrir o catálogo, ou avisar "cadastre-se para receber". |
| 11 | baixo | `/revenda`, "Quanto você ganha" (captura `revenda-desktop.png`) | O número grande aparece como "0%" até a animação rodar. | Se eu passo rápido, leio "0% de lucro". | Começar já mostrando o valor final. |

## O que falta
1. Uma página ou seção para **lojistas e empresas**, com condições comerciais próprias: preço de atacado por faixa de quantidade, pedido mínimo e prazo.
2. **Pronta-entrega ou lote para estoque**: uma linha de produtos prontos (datas sazonais) que eu possa ter na prateleira.
3. **Exclusividade regional**: se eu vendo em Santo André, quero saber se a loja do outro shopping vai ter a mesma arte.
4. **Nota fiscal e faturamento para CNPJ**, com formas de pagamento B2B (boleto, prazo de 28 dias).
5. **Material de ponto de venda**: display, plaquinha, fotos para vitrine e expositor de chaveiro.
6. **Consignação ou kit de entrada** para testar com pouco risco.
7. No painel: pedido de **reposição** (repetir o último pedido), histórico de compras da loja e previsão de entrega.
8. Um **contato comercial separado** (nome de uma pessoa, WhatsApp ou e-mail comercial, horário).

## Na minha voz
"Gostei da arte, é diferente do que eu acho no fornecedor de caneca branca. Mas eu tenho loja, CNPJ e duas funcionárias. Não vou vender de porta em porta por 20% de comissão, eu quero comprar com preço de atacado e ter na prateleira. Me diz o pedido mínimo, o prazo e se sai nota, que aí a gente conversa."

## Perguntas que ficaram sem resposta
- Vocês vendem para loja no atacado, ou só por revendedor com comissão?
- Qual é o preço de custo por peça e a partir de quantas peças?
- Qual é o pedido mínimo e o prazo de produção?
- Tem produto pronto a pronta-entrega, ou é tudo por encomenda?
- Emitem nota fiscal para CNPJ? Aceitam boleto com prazo?
- Dá para ter exclusividade de arte ou de região?
- Mandam display ou material de vitrine? Fazem consignação?
- Como o produto chega na loja e quem paga o frete?
- Com quem eu falo do comercial, além do WhatsApp geral?
