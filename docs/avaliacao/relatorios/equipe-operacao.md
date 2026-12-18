# Camila Reis (equipe de operação) — avaliação

**Quem sou:** Camila, 27 anos, cuido do atendimento e da fila de produção da !Creative, com o painel aberto no notebook e o WhatsApp no celular o dia inteiro.
**O que eu tentei fazer:**
- Aprovar e recusar cadastros, ver tudo que a pessoa preencheu, filtrar e mandar o link de senha: ⚠️ com dificuldade
- Cadastrar a coleção do mês (10 produtos) com foto e preço e desativar a coleção antiga: ❌ não consegui (não tem foto, e é um produto de cada vez)
- Ver a fila do dia, mudar status em lote, achar pedido por cliente ou revendedor, ver o que produzir hoje, imprimir ou exportar: ❌ não consegui (só dá para filtrar por status e mudar um pedido por vez)
- Fechar o mês de comissões, ver quanto pagar para cada revendedor e marcar como pago: ⚠️ com dificuldade
- Publicar aviso, subir catálogo, responder mensagens, publicar post: ✅ consegui (com algumas faltas)
- Aguentar o pico de Dia das Mães e Natal: ❌ não aguenta do jeito que está

## Resumo
O painel é limpo e os textos são claros. Dá para entender cada tela sem treinamento, e algumas coisas foram muito bem pensadas: o link de senha sai pronto para mandar no WhatsApp, o pedido guarda o preço da época e as mensagens sem resposta aparecem no menu. O problema é que tudo é feito um item por vez. Não tenho busca, não tenho ação em lote, não sei o que precisa ser produzido hoje e não consigo imprimir a fila. Num dia de 40 pedidos isso vira 120 cliques só para andar com os status, e eu ainda teria que montar a lista de produção num caderno. No Natal eu voltaria para a planilha.

## Notas (0 a 10)
- **Aprovar cadastros: 7.** O fluxo de aprovar, gerar o link e mandar pelo WhatsApp ou e-mail é ótimo, mas não tenho busca, não tenho onde anotar a conversa e o "Recusar" não pede confirmação.
- **Gerir produtos: 4.** Dá para cadastrar nome, preço e ativar, mas não tem foto, é um por vez, e desativar uma coleção é desmarcar e salvar linha por linha.
- **Fila de pedidos: 3.** A lista por status é clara, mas não tem busca, filtro por revendedor, ação em lote, lista do que produzir nem impressão, e eu não consigo registrar um pedido que chegou pelo WhatsApp.
- **Fechamento de comissões: 5.** Vejo quanto cada um tem a receber e pago com um clique. Mas não existe "fechar o mês": o botão quita tudo que está pendente, e o valor que eu confirmo pode não ser o que é gravado.
- **Comunicação com revendedores: 6.** Aviso, arquivo, resposta e post funcionam bem, mas o aviso não chega por e-mail nem WhatsApp, não dá para editar aviso nem arquivo, e eu não consigo começar uma conversa com uma revendedora.
- **Aguenta o pico? 3.** Sem lote, sem busca e sem a visão do dia, o volume de Natal não cabe nesse painel.

## O que funciona
- O Início mostra em números o que pede atenção (pedidos novos, em produção, comissões a pagar, cadastros novos, mensagens sem resposta), e cada número leva para a lista certa (`src/app/painel/page.tsx:98-104`).
- No cadastro, o botão "Chamar no WhatsApp" já vem com a mensagem pronta (`cadastros/Acoes.tsx:32-39`).
- Ao aprovar, o convite vai por e-mail e eu ainda ganho o link com "Enviar pelo WhatsApp" e "Copiar link". O cadastro também não some da tela antes de eu mandar o link (`cadastros/Acoes.tsx:95-127`, `cadastros/actions.ts:81-85`).
- "Novo link de senha" para quem perdeu o primeiro (`cadastros/Acoes.tsx:60-67`).
- Filtros com contagem em Cadastros e Pedidos ("Novos 3", "Em andamento 12").
- No pedido, um botão só para o próximo passo ("Iniciar produção", depois "Marcar como pronto", depois "Marcar como entregue"), com linha do tempo e "Falar com [revendedora]" no WhatsApp (`pedidos/[id]/page.tsx:103-133`). A revendedora recebe e-mail a cada mudança.
- O pedido guarda o preço e a comissão do dia em que foi feito, então mudar o preço não bagunça pedido antigo (`produtos/page.tsx:17-18`).
- Pedido com comissão já paga fica travado e não muda mais (`pedidos/actions.ts:100`).
- Comissão por revendedora editável na própria tabela (`comissoes/Controles.tsx:7-35`).
- Mensagens: o menu conta as conversas abertas, tem filtros e um botão de WhatsApp dentro da conversa.
- O envio de arquivo mostra a porcentagem e aceita até 200 MB.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/painel/pedidos` (`pedidos/page.tsx:79-127`) | Não tem busca por cliente, número ou revendedora. O único filtro é o status, e a lista mostra até 300 pedidos. | A revendedora me chama no WhatsApp perguntando "e o pedido da Dona Márcia?" e eu tenho que rolar a lista inteira. | Campo de busca (cliente, número, revendedora), filtro por revendedora e por período. |
| 2 | crítico | `/painel/pedidos` e `pedidos/[id]/MudarStatus.tsx` | O status muda só dentro de cada pedido, um de cada vez. A lista não tem caixa de seleção. | São 40 pedidos por dia no pico, com 3 trocas de status cada: abrir, clicar, voltar, 120 vezes. | Seleção múltipla na lista com "Iniciar produção / Pronto / Entregue" para os marcados. |
| 3 | crítico | `/painel/pedidos` | A lista mostra "Itens: 5" mas não diz quais produtos são. Não existe uma tela de "o que produzir". | Eu preciso saber quantas canecas e quantas almofadas entram na produção hoje. Hoje teria que abrir pedido por pedido e somar à mão. | Tela "Produção" que soma os itens dos pedidos em "Recebido" e "Em produção" por produto, com as observações de arte. |
| 4 | alto | Pedidos (lista e detalhe) | Não tem botão de imprimir nem de exportar (planilha ou PDF). | A produção trabalha com papel na bancada, e o fechamento eu confiro em planilha. | "Imprimir fila" / "Imprimir pedido" (folha de produção) e "Exportar CSV". |
| 5 | alto | `pedidos/actions.ts:18` | Só a revendedora consegue registrar pedido. A equipe recebe "Pedidos são registrados pelos revendedores." | Muita revendedora manda o pedido por áudio no WhatsApp. Eu não consigo lançar por ela, e o pedido fica fora do painel e da comissão. | Deixar a equipe criar um pedido escolhendo a revendedora. |
| 6 | alto | `comissoes/Controles.tsx:45` × `comissoes/actions.ts:30-36` | A confirmação mostra o valor que estava na tela quando ela abriu. Já o pagamento quita tudo que estiver entregue naquele momento. Se alguém marcou um pedido como entregue nesse meio-tempo, o valor gravado é maior do que o que eu confirmei. | Eu faço o Pix de R$ 180 e o painel registra R$ 240. Depois a revendedora vê "já recebido" errado e eu não tenho como desfazer. | Gravar só os pedidos que apareceram na tela (ou conferir o valor antes de gravar) e mostrar a lista de pedidos antes de confirmar. |
| 7 | alto | `/painel/comissoes` (`comissoes/actions.ts:23-36`) | Não existe "fechar o mês". O pagamento quita tudo que está entregue e pendente, de qualquer data. | A regra é pagar no mês. Se entregaram um pedido no dia 1º, ele entra junto no pagamento do mês anterior. | Escolher o período ("entregues até 30/11") e mostrar o resumo do mês por revendedora antes de pagar. |
| 8 | alto | `/painel/comissoes` | Não dá para desfazer um pagamento registrado por engano, nem ver quais pedidos entraram nele (o histórico mostra só a quantidade, `comissoes/page.tsx:61`). | Um clique errado vira dinheiro "pago" que não foi pago, sem volta. | Ver os pedidos de cada pagamento e ter um "Estornar" com confirmação. |
| 9 | alto | `/painel/produtos` (`produtos/LinhaProduto.tsx`) | O formulário não tem campo de foto, embora o produto tenha lugar para imagem (`db/schema.sql:29`). | Coleção sem foto não serve: a revendedora vende pela imagem. | Enviar a foto na linha do produto, com miniatura. |
| 10 | médio | `/painel/produtos` | Para cadastrar a coleção, preencho e clico em "Adicionar" 10 vezes. Para desativar a antiga, desmarco e salvo linha por linha. Também não dá para apagar nem reordenar produto. | É meia hora de cliques todo mês, e se eu esquecer uma linha o produto velho continua aparecendo. | "Desativar todos desta categoria", colar vários produtos de uma vez, arrastar para ordenar, arquivar. |
| 11 | médio | `produtos/LinhaProduto.tsx:16,51` | Produto novo nasce desativado, com a caixa "Ativo" desmarcada. | Eu adiciono tudo, aviso as revendedoras, e ninguém vê nada no novo pedido. | Deixar marcado por padrão quando tiver preço, ou avisar "salvo, mas inativo". |
| 12 | médio | `pedidos/[id]/MudarStatus.tsx:19-22` | "Iniciar produção", "Pronto" e "Entregue" não pedem confirmação, mandam e-mail na hora para a revendedora e não têm "voltar um passo". O único jeito de voltar é Cancelar, Reabrir (volta para Recebido) e avançar de novo, e cada passo manda outro e-mail. | No corre eu clico errado, a revendedora recebe "foi entregue" e depois "foi cancelado". | Botão "voltar etapa" sem e-mail, ou alguns segundos para desfazer antes de enviar. |
| 13 | médio | `cadastros/Acoes.tsx:50-54` | "Recusar" muda o status na hora, sem confirmação. | Fica do lado de "Aprovar e criar acesso" e é fácil errar. | Pedir confirmação ou mostrar "Desfazer". |
| 14 | médio | `/painel/cadastros` | Não tem busca, e o campo de anotações (`notas`, `db/schema.sql:13`) não aparece na tela. | Com 15 cadastros por semana, eu esqueço o que conversei com cada pessoa e quem ficou de responder. | Busca por nome ou cidade e uma caixa de anotações no cadastro. |
| 15 | médio | `cadastros/page.tsx:101-122` | Do cadastro eu vejo só nome, cidade, WhatsApp, e-mail e data. Não sei há quanto tempo a pessoa está esperando nem se já foi chamada. | Preciso saber quem está esperando resposta. | Mostrar "esperando há 3 dias" e ordenar os mais antigos primeiro na aba Novos. |
| 16 | médio | `/painel/avisos` (`avisos/actions.ts:9-20`) | O aviso só aparece dentro do painel. Não vai e-mail nem WhatsApp, e depois de publicado não dá para editar. | "Pedidos de Natal até dia 15" precisa chegar em todo mundo. Se tiver erro de digitação, tenho que apagar e publicar de novo. | Opção "mandar por e-mail também" e botão Editar. |
| 17 | médio | `/painel/mensagens` (`mensagens/actions.ts:19`) | A equipe não consegue começar uma conversa ("Só revendedores abrem conversas por aqui."). A lista de mensagens também não tem busca. | Não consigo cobrar uma revendedora pelo painel nem achar a conversa antiga sobre um assunto. | "Nova mensagem para…" para a equipe e busca por revendedora ou assunto. |
| 18 | baixo | `/painel/arquivos` | Não dá para editar o título nem trocar o arquivo, só apagar e subir de novo. A revendedora também não é avisada de que chegou catálogo novo. | Todo mês o catálogo muda, e o arquivo antigo fica misturado com o novo se eu não apagar. | "Substituir arquivo" e um aviso automático de "Catálogo novo disponível". |
| 19 | baixo | `src/app/painel/page.tsx:98-104` | O Início mostra só números. Não aparece a lista do que fazer hoje. | Eu queria abrir o painel de manhã e ver numa tela só: pedidos novos, o que produzir, quem espera resposta. | Abaixo dos números, as 5 primeiras linhas de cada fila. |
| 20 | baixo | `/painel/pedidos` | O pedido não tem data prometida de entrega, e a lista ordena do mais novo para o mais velho. | No pico o que importa é o que vence primeiro, não o que chegou por último. | Campo "entregar até" e ordem pela data de entrega. |

## O que falta
1. Busca e filtros de verdade em Pedidos: cliente, número, revendedora e período.
2. Ação em lote para mudar o status de vários pedidos de uma vez.
3. Tela de produção do dia, com os itens somados por produto e as observações de arte.
4. Imprimir a folha de produção e exportar pedidos e comissões para planilha.
5. Equipe registrar pedido em nome de uma revendedora.
6. Fechamento de comissões por mês, com conferência dos pedidos, valor travado no que eu vi e estorno.
7. Foto do produto e ações por coleção (ativar ou desativar a categoria toda, cadastrar várias de uma vez).
8. Data prometida de entrega no pedido.
9. Anotações e busca nos cadastros, mostrando há quanto tempo a pessoa espera.
10. Aviso que também vai por e-mail ou WhatsApp, e editar aviso e arquivo.
11. Equipe poder iniciar uma conversa com uma revendedora.
12. Desfazer o último status sem disparar e-mail.

## Na minha voz
"Gostei, é bonito e eu entendo tudo de primeira. O link de senha pronto para mandar no Zap me salvou. Mas pedido é um por um, sem busca e sem a lista do que produzir. No Natal eu vou abrir a planilha do lado e o painel vira só um lugar para conferir. E o botão de pagar comissão me dá medo: se eu errar, não tem volta."

## Perguntas que ficaram sem resposta
- Quando um pedido chega pelo WhatsApp, quem lança no painel? Hoje a equipe não consegue.
- O "fechar o mês" é por data de entrega? O que acontece com o pedido entregue no dia 1º?
- Se eu registrar um pagamento errado, como corrijo?
- Onde entra a foto do produto? A revendedora vê foto no novo pedido?
- O cliente final tem prazo de entrega combinado? Onde eu vejo isso?
- O aviso chega para a revendedora que não abre o painel?
- Dá para ter mais de uma pessoa da equipe sem uma desfazer o clique da outra? Hoje não vejo quem mudou o status de um pedido.
