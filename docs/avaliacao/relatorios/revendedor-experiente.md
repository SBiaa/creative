# Revendedor experiente (Anderson Ribeiro) — avaliação

**Quem sou:** Anderson, 47 anos, BH, 15 anos revendendo por catálogo, 200 clientes numa planilha, vendo pra pessoa física e pra empresa no fim do ano.
**O que eu tentei fazer:**
- ❌ Achar as regras do negócio na home e na /revenda (comissão, pedido mínimo, prazo, frete, quando recebo, inadimplência, defeito): a maioria está entre colchetes ou nem existe.
- ⚠️ Lançar um pedido de 30 canecas para uma empresa, cada uma com um nome: dá pra lançar 30 unidades, mas os 30 nomes e artes vão todos num campo de texto só, sem anexo.
- ⚠️ Acompanhar pedidos: tem filtro por status, mas não tem busca, nem histórico por cliente, nem exportação.
- ⚠️ Conferir comissões: vejo pedido a pedido o que está a receber, mas depois de pago não sei quais pedidos entraram em cada pagamento.
- ⚠️ Pegar material de venda: tem a seção de arquivos, mas é só um botão "Baixar", sem prévia, sem texto pronto e sem tabela de preços.

## Resumo
A vitrine é bonita e o painel é bem simples de usar. O fluxo pedido → produção → entregue → comissão a receber → pago faz sentido e é o que eu espero de uma empresa séria. O que me segura de entrar é que **as regras não estão escritas**: a home fala "[X%] de comissão", a /revenda fala "20%", e pedido mínimo, prazo, entrega e forma de repasse estão todos "[Definir]". Pra quem vende pra empresa, falta o básico: condição por volume, uma arte por nome, frete e prazo garantido. E sem busca, sem cadastro de cliente e sem exportar, eu vou continuar na minha planilha e lançar tudo duas vezes.

## Notas (0 a 10)
- **Regras claras: 2.** Pedido mínimo, prazo, entrega, taxa de entrada e como recebo estão em placeholder, e não há uma palavra sobre cliente que não paga, defeito ou troca.
- **Condição comercial: 3.** Os 20% estão no painel e na /revenda, mas na home aparece "[X%]". "Quanto mais vende, mais ganha" sugere faixa por volume, só que a comissão é fixa e não existe preço especial pra empresa.
- **Lançar pedidos: 5.** O formulário é rápido, mostra subtotal e a minha comissão na hora. Mas não guarda cliente, não aceita arte anexada e personalização por unidade vira um textão.
- **Acompanhar pedidos: 4.** A linha do tempo (Recebido → Em produção → Pronto → Entregue) é boa. Faltam busca, filtro por cliente e por data, exportar e previsão de entrega.
- **Controle de comissão: 6.** Os três cartões (a caminho, a receber, já recebido) e a tabela de pedidos a receber são do jeito certo. Perde ponto porque o pagamento não lista os pedidos que quitou e não sai nada pra eu bater com a planilha.
- **Material de venda: 4.** Tem lugar pro catálogo do mês e pro kit de divulgação. Mas é só baixar arquivo, sem prévia nem texto pronto pra WhatsApp, e eu não tenho uma tabela de preços pra mandar pro cliente.

## O que funciona
- O preço vem do catálogo e o painel calcula total e comissão na hora de lançar (`src/app/painel/pedidos/novo/NovoPedido.tsx:127-134`). Assim ninguém erra a conta.
- A comissão fica gravada no pedido com a % daquele momento (`db/schema.sql:84-85`): se mudarem a % depois, o que já vendi não muda.
- A tela do pedido mostra a situação da comissão em português claro: "a caminho", "a receber", "paga em DD/MM/AAAA" (`src/app/painel/pedidos/[id]/page.tsx:79-80`).
- Os cartões de "a caminho / a receber / já recebido" e a lista do que está a receber, com o link de cada pedido (`src/app/painel/comissoes/page.tsx:102-145`).
- O pedido tem número (#0001) e eu posso cancelar enquanto ele ainda está "Recebido".
- O "Dúvidas e ideias" e os avisos ficam no painel, sem se perder no WhatsApp.
- O "Preciso ter estoque? Não" está escrito e é o tipo de resposta que eu quero ver em tudo.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/revenda` FAQ (`src/app/revenda/page.tsx:50-54`) | As respostas de pedido mínimo, prazo, entrega e taxa estão literalmente "[Definir]", "[X dias úteis…]", "[Entrega / retirada / envio, e onde]". | Sem prazo e sem frete eu não consigo prometer nada pro cliente. Ver colchete na página é sinal de empresa que ainda não está pronta. | Preencher antes de divulgar, e com número: "pedido mínimo X peças", "produção em X dias úteis", "entrega em BH por R$ X". |
| 2 | crítico | `/revenda` "Quanto você ganha" (`src/app/revenda/page.tsx:145`) | "[Como e quando o revendedor recebe — ex.: repasse por Pix toda semana]". O painel diz "a equipe paga uma vez por mês" (`src/app/painel/comissoes/page.tsx:97-100`). | É a primeira coisa que eu pergunto, e as duas telas não batem. Não diz o dia, nem se é Pix. | Uma regra só: "comissão dos pedidos entregues até o dia X é paga por Pix no dia Y". Repetir igual no site e no painel. |
| 3 | alto | Home: Hero, Como funciona e Ganhos (`src/components/Hero.tsx:14`, `src/components/ComoFunciona.tsx:39`, `src/components/Ganhos.tsx:14-24`, `src/lib/site.ts:5-8`) | A home mostra "[X%] de comissão", "[REGRAS DA COMISSÃO]" e "vendeu [R$ 500], recebe [R$ X]", enquanto a /revenda fala 20%. | Se a vitrine não sabe quanto eu ganho, eu desconfio. | Pôr 20% e um exemplo real em `site.ts`. |
| 4 | alto | Regras de comissão como um todo (`/revenda`, `/painel/comissoes`) | Não está escrito o que acontece se o cliente não paga, se a peça vem com defeito, quem recebe o dinheiro do cliente ("Como o cliente paga? Por Pix ou em dinheiro": pago a quem?) nem se a comissão é sobre o preço cheio. | Em 15 anos, o que me deu prejuízo foi calote e troca. Sem isso por escrito, não fecho pedido grande. | Uma página "Regras da revenda" no painel com pagamento do cliente, inadimplência, defeito/troca, cancelamento e comissão. |
| 5 | alto | `/painel/pedidos/[id]` (`page.tsx:113-122`, `actions.ts:88-104`) | A equipe pode cancelar um pedido já entregue enquanto a comissão não foi paga, e a comissão some do "a receber" sem aviso nem motivo. | Eu entreguei, o cliente recebeu, e meu dinheiro some do painel sem explicação. Isso quebra a confiança. | Pedir um motivo no cancelamento, mostrar esse motivo pro revendedor e avisar por e-mail ou WhatsApp. Depois de entregue, travar ou exigir justificativa. |
| 6 | alto | `/painel/pedidos/novo` (`NovoPedido.tsx:111-119`) | A personalização é um único campo de texto (máx. 2000 caracteres) e não tem anexo de arte, logo ou planilha de nomes. | 30 canecas com 30 nomes, mais o logo da empresa, num textão vai dar erro de grafia. E aí, quem paga a refação? | Deixar colar uma lista de nomes (uma linha por unidade), anexar o logo/arte e mostrar uma prova pra aprovar antes de produzir. |
| 7 | alto | Condição para empresas: home (catálogo "Onboarding e brindes", faixa "kits para empresas") e `/painel/pedidos/novo` | O site vende "kits para empresas", mas não tem preço por quantidade, desconto por volume, nota fiscal, nem campo de CNPJ/empresa no pedido. O preço é fixo por item. | Fim de ano é quando eu faço volume com empresa. Sem tabela por quantidade eu não monto proposta. | Faixas de preço por quantidade (10+, 30+, 50+) e um campo "empresa/CNPJ". Dizer se emite nota. |
| 8 | médio | `/revenda` "Quanto você ganha" (`page.tsx:137-143`) | "Quanto mais vende, mais ganha" e "20% no mínimo" dão a entender que a % sobe, mas a comissão é fixa por revendedor (`db/schema.sql:58`). | Vou cobrar o "acima de 20%" que a página prometeu. | Ou mostrar as faixas de verdade, ou trocar por "20% em todo pedido". |
| 9 | médio | `/painel/pedidos` (`page.tsx:79-85`, `:50`) | Só filtra por status. Não tem busca por cliente ou número, nem filtro por data, e a lista para em 300 pedidos. | Com 200 clientes eu preciso achar "o pedido da Dona Célia de outubro" em segundos. | Campo de busca (cliente/número), filtro por mês e o total do período no topo. |
| 10 | médio | `/painel/comissoes` (`page.tsx:41-69`, `actions.ts:25-49`) | "Pagamentos recebidos" mostra data, observação, quantidade de pedidos e valor, mas não **quais** pedidos. | Pra bater com a planilha eu preciso do extrato do Pix com a lista dos pedidos. | Abrir cada pagamento com a lista de pedidos e permitir baixar em CSV/PDF. |
| 11 | médio | Painel inteiro | Não existe exportação (CSV/Excel) de pedidos nem de comissões. | Minha contabilidade e meu controle são em planilha. Sem exportar, eu digito tudo duas vezes. | Botão "Exportar" em Meus pedidos e Comissões. |
| 12 | médio | `/painel/pedidos/novo` e `/painel/pedidos/[id]` | Não tem campo de data de entrega desejada nem previsão de entrega: o placeholder só sugere escrever a data no texto. Também não dá pra editar o pedido depois de enviado, só cancelar. | Pedido de empresa tem data (confraternização). Errou um item? Tenho que cancelar e lançar tudo de novo. | Campo "precisa até" com a previsão da equipe, e edição enquanto o pedido estiver "Recebido". |
| 13 | médio | `/painel/arquivos` (`page.tsx:80`) | Cada material é só nome, tamanho e "Baixar", sem miniatura nem texto pronto. | No celular eu quero ver a arte e mandar direto, não baixar um ZIP pra descobrir o que tem dentro. | Prévia da imagem, botão "Compartilhar no WhatsApp" e legenda pronta pra copiar. |
| 14 | médio | Painel do revendedor | Não existe tabela de preços para o revendedor: o preço só aparece dentro do select do novo pedido. A tela Produtos é só da equipe (`src/app/painel/produtos/page.tsx:33`). | Cliente pergunta "quanto é?" e eu tenho que fingir que vou lançar um pedido pra descobrir. | Tela "Catálogo e preços" para o revendedor, com foto, preço e um PDF pra mandar. |
| 15 | baixo | Home, "Folheie os catálogos" (`src/components/Catalogos.tsx:35,55,80`) | "Ver catálogo de dezembro" e "Ver catálogo empresas" levam pro formulário de cadastro, não pro catálogo. As capas e fotos ainda são caixas "Foto: caneca" (capturas `home-desktop.png` e `home-360.png`). | Eu queria ver o produto e o preço antes de me cadastrar. Clicar em "ver catálogo" e cair num formulário parece pegadinha. | Mostrar uma amostra do catálogo (PDF ou imagens), ou mudar o texto do botão para "Receber o catálogo". |
| 16 | baixo | `/revenda` desktop, card "Quanto você ganha" (captura `revenda-desktop.png`) | Na captura de desktop o número aparece "0%" (contador animado). | Se eu passo rápido e vejo "0% de lucro", é estranho. | Começar mostrando 20% e animar só se for o caso. |

## O que falta
1. **Página de regras da revenda** escrita e assinável: comissão, quando e como paga, pedido mínimo, prazo, frete/entrega, quem recebe do cliente, calote, defeito/troca, cancelamento.
2. **Condição para empresa e volume**: preço por faixa de quantidade, campo de empresa/CNPJ, nota fiscal.
3. **Personalização por unidade**: lista de nomes, anexo de arte/logo e prova para aprovar antes de produzir.
4. **Cadastro de clientes**: salvar o cliente, puxar no próximo pedido e ver o histórico de compras dele.
5. **Busca e exportação** de pedidos e comissões (CSV), com filtro por período.
6. **Extrato de cada pagamento** de comissão, com a lista de pedidos quitados.
7. **Prazo no pedido**: data desejada e previsão de entrega confirmada pela equipe.
8. **Tabela de preços e catálogo** visíveis no painel, com material pronto pra compartilhar (imagem e legenda).
9. Aviso ao revendedor quando um pedido dele é cancelado ou muda de status (hoje o e-mail de status só existe quando a equipe avança o pedido, e o cancelamento não informa motivo).

## Na minha voz
"Bonito é, mas eu não vendo bonito, eu vendo regra clara. Me diz o prazo, o mínimo, quanto custa a entrega e que dia cai o Pix, e me deixa subir a planilha de nomes da empresa. Aí eu trago meus 200 clientes. Enquanto tiver '[Definir]' na página, eu fico na minha planilha."

## Perguntas que ficaram sem resposta
- Qual é o pedido mínimo? Tem mínimo por pedido ou por mês?
- Quantos dias úteis leva a produção? E num pedido de 30 ou 50 canecas?
- Como o produto chega em BH: frete, retirada, quem paga, quanto custa?
- O cliente paga a mim ou à !Creative? Se ele paga a mim, eu repasso o valor menos a comissão?
- Se o cliente não paga, quem perde? Minha comissão cai?
- Se a caneca vem com defeito ou com o nome errado, quem paga a refação e em quanto tempo?
- Em que dia do mês a comissão cai, e é por Pix?
- Existe preço ou comissão diferente para volume e para empresa? Emitem nota fiscal?
- Tem taxa para entrar ou mensalidade?
- Posso vender por um preço acima da tabela (margem própria) ou o preço é fixo?
