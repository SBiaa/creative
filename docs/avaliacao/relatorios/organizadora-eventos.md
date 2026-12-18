# Renata Dias, organizadora de eventos — avaliação

**Quem sou:** cerimonialista em Sorocaba e mãe na comissão de formatura do 9º ano; preciso de 120 chaveiros para um casamento e 80 squeezes com o nome de cada formando, numa data que não pode atrasar.
**O que eu tentei fazer:**
- ❌ Ver se o site faz lembrancinha de evento em quantidade, com exemplos de casamento, formatura, escola e chá de bebê
- ❌ Achar preço por quantidade, prazo para lote, como mandar a lista de nomes, prova da arte, entrega no local e pagamento com sinal ou parcelado
- ⚠️ Começar um pedido: só consegui achar o WhatsApp, e nada me diz o que mandar
- ⚠️ Passar o pedido por uma revendedora: ela consegue registrar, mas a lista de 80 nomes vai num campo de texto livre, sem data de entrega e sem prova de arte

## Resumo
O site é bonito e os produtos que eu quero estão lá: chaveiro e squeeze. Só que ele foi feito para recrutar revendedora, não para quem compra. Nenhuma página fala em casamento, formatura ou chá de bebê, e não aparece um único exemplo de lembrancinha de evento. Prazo, pedido mínimo e entrega estão literalmente em branco no site ("[X dias úteis…]", "[Definir]"), e para quem tem data marcada isso me faz desistir. O único caminho que sobra é chamar no WhatsApp e torcer.

## Notas (0 a 10)
- **Atende eventos? — 3.** Vende chaveiro e squeeze, e o chaveiro diz "ótimo pra vender em quantidade", mas nada fala em casamento, formatura ou escola, e não tem foto de evento.
- **Informação de lote e prazo — 1.** Não tem preço por faixa de quantidade, e as respostas sobre prazo, mínimo e entrega ainda estão entre colchetes.
- **Caminho para pedir — 3.** O WhatsApp está no rodapé e no fim da página, mas todos os botões grandes me mandam para o cadastro de revendedora.
- **Confiança no prazo — 2.** Sem prazo escrito, sem data de entrega no pedido e sem prova de arte, eu não teria coragem de fechar um casamento por aqui.

## O que funciona
- Tem chaveiro e squeeze, os dois itens que eu preciso (`/revenda`, vitrine de produtos).
- A frase do chaveiro, "Lembrancinha pequena… Ótimo pra vender em quantidade" (`src/components/revenda/VitrineProdutos.tsx:62`), é exatamente o que eu queria ler.
- Na vitrine de `/revenda` aparecem fotos reais de caneca, almofada e chinelo. Isso passa confiança.
- O número do WhatsApp está escrito por extenso, (11) 93407-0411, no rodapé e no formulário.
- No painel, a revendedora pode pedir 120 de um item só (aceita até 999) e o total aparece na hora (`src/app/painel/pedidos/novo/NovoPedido.tsx:73-85`).
- O campo de observação já sugere "nomes" e "data de entrega desejada" (`NovoPedido.tsx:117`).
- O pedido mostra as etapas recebido → em produção → pronto → entregue (`src/app/painel/pedidos/[id]/page.tsx:33`), o que ajuda a acompanhar.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/revenda`, FAQ (`src/app/revenda/page.tsx:52`) | "Quanto tempo demora a produção?" tem como resposta "[X dias úteis depois da confirmação do pedido]" | Prazo é a primeira coisa que eu procuro, e ver um texto ainda por preencher me faz achar que o site não está pronto | Escrever o prazo real, e um prazo próprio para lote (por exemplo, "acima de 50 peças: X dias úteis") |
| 2 | crítico | `/` e `/revenda`, o site todo | Não aparecem as palavras casamento, formatura, escola, chá de bebê nem evento. Em `/revenda`, "lembrancinha" aparece só uma vez, numa lista de datas (`page.tsx:43`) | Eu entro, não me vejo ali e vou para outro fornecedor | Criar uma seção "Lembrancinhas para eventos" com fotos de pedidos de casamento e formatura |
| 3 | crítico | `/`, todos os botões da home (`Hero.tsx:17`, `Catalogos.tsx:35,55,80`) | "Ver catálogo de dezembro" e "Ver catálogo empresas" me levam para o formulário "Onde você vai revender" | Eu quero comprar, não revender. Clico para ver o catálogo e caio num cadastro | Abrir o catálogo de verdade, e ter um botão "Quero fazer um pedido para meu evento" |
| 4 | alto | `/revenda`, FAQ (`page.tsx:51,54`) | "Tem pedido mínimo?" → "[Definir]"; "Como o produto chega?" → "[Entrega / retirada / envio, e onde]" | Preciso saber se entregam em Sorocaba, no salão, e se 80 peças passa do mínimo | Preencher essas respostas e dizer se fazem entrega no local do evento |
| 5 | alto | Site todo | Não tem preço de nenhum produto, nem tabela por quantidade | Com 120 chaveiros, o desconto por volume decide a compra | Mostrar "a partir de R$ X" e faixas (50+, 100+) |
| 6 | alto | `/painel/pedidos/novo` (`NovoPedido.tsx:111-118`) | A lista de 80 nomes vai num campo único de texto livre, limitado a 2.000 caracteres e sem anexo | 80 nomes com sobrenome quase enchem o campo, e não tem como mandar a planilha da escola. É assim que nome sai errado | Permitir anexar planilha, ou ter um campo de "um nome por linha" que conta os nomes e confere com a quantidade |
| 7 | alto | `/painel/pedidos/novo` | Não tem campo de data do evento nem de data limite de entrega, só a dica dentro do texto livre | A data some no meio da observação e ninguém da produção vê como prioridade | Criar um campo obrigatório "Precisa entregar até" e mostrar essa data na lista de pedidos |
| 8 | alto | Painel, detalhe do pedido (`pedidos/[id]/page.tsx:33`) | As etapas pulam de "recebido" para "em produção". Não existe etapa de "arte enviada para aprovação" | Em lote com nomes, sem prova de arte aprovada eu não pago | Criar a etapa "aguardando aprovação da arte", com a imagem da prova e um botão de aprovar |
| 9 | médio | `/revenda`, FAQ (`page.tsx:53`) | "Como o cliente paga?" → "Por Pix ou em dinheiro." Não fala de sinal nem de parcelas | Comissão de formatura junta o dinheiro aos poucos, e cerimonial trabalha com sinal | Explicar se dá para pagar sinal + restante, ou parcelado |
| 10 | médio | `/`, formulário "Bora revender" (`Cadastro.tsx:92`) | O link "ou chama direto" abre o WhatsApp sem mensagem pronta, e é o único caminho para quem quer comprar | Eu não sei o que mandar (quantidade? data? nomes?) e perco tempo | Ter um link "Orçamento para evento" com mensagem pronta: evento, data, produto, quantidade, cidade |
| 11 | baixo | `/`, "Saiu do estúdio" e hero | Os cartões ainda mostram "Foto: chaveiro" e "Foto: squeeze" em vez de foto | Sem foto, não sei a qualidade nem o tamanho do chaveiro que vai na mesa dos convidados | Colocar fotos reais, de preferência de lembrancinhas já entregues |

## O que falta
1. Prazo de produção escrito, de preferência com prazo de lote e "garantia de data" para eventos.
2. Uma página ou seção de eventos (casamento, formatura, escola, chá de bebê, corporativo) com fotos de pedidos reais.
3. Tabela de preço por quantidade e pedido mínimo.
4. Um caminho de orçamento para cliente final que não seja o cadastro de revendedora: botão ou formulário de "pedido para evento".
5. Envio da lista de nomes por planilha, com conferência da quantidade.
6. Prova de arte para aprovar antes de produzir, registrada no pedido.
7. Campo de data de entrega no pedido do painel, visível para a equipe.
8. Informação de entrega e frete para fora de São Paulo (Sorocaba), e se entregam no local do evento.
9. Condição de pagamento com sinal ou parcelado para comissões e cerimonial.

## Na minha voz
"Achei lindo, e tem o chaveiro e o squeeze que eu queria, mas o site não me diz quanto tempo leva. Na parte do prazo está escrito 'X dias úteis'. Casamento não remarca, né? Eu ia chamar no WhatsApp só para perguntar o básico, e se demorassem para responder eu já fechava com outra pessoa."

## Perguntas que ficaram sem resposta
- Quantos dias úteis para produzir 120 chaveiros? E 80 squeezes com nome?
- Vocês garantem a data? E se atrasar?
- Tem pedido mínimo? Quanto sai a unidade em 100 peças?
- Como eu mando os 80 nomes: planilha, foto da lista, texto?
- Eu recebo uma prova da arte (com os nomes) para aprovar antes?
- Entregam em Sorocaba? No local da festa? Quanto custa o frete?
- Dá para pagar sinal e o restante na entrega, ou parcelar?
- Posso comprar direto com vocês ou preciso passar por uma revendedora? Como acho uma?
- O squeeze vem em quais cores e tamanhos? Tem foto?
