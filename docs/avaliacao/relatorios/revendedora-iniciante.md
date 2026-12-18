# Revendedora iniciante (Cláudia) — avaliação

**Quem sou:** Cláudia Souza, 34 anos, de Guarulhos, mãe de dois, trabalho meio período no mercado. Quero uma renda extra sem tirar dinheiro do bolso, nunca revendi nada e uso só o celular.

**O que eu tentei fazer:**
- ⚠️ Entender pela /revenda o que é, quanto ganho e se preciso pagar: o que é e quanto eu ganho ficou claro, mas se preciso pagar não.
- ⚠️ Decidir se faço o cadastro: eu faria, mas com um pé atrás por causa da pergunta "Preciso pagar?" sem resposta.
- ✅ Criar a senha em /definir-senha e entrar em /entrar: é simples e fácil de entender.
- ⚠️ Achar o catálogo pra mandar pras clientes: ele fica em "Arquivos", e eu nunca ia procurar lá.
- ✅ Registrar o pedido de 2 canecas pra minha vizinha: o painel mostra o total e a minha comissão na hora.
- ⚠️ Descobrir quanto e quando vou ganhar: o quanto aparece certinho, mas o quando fica só em "uma vez por mês".
- ✅ Tirar uma dúvida: tem o botão "Tirar dúvida" no início e "Dúvidas e ideias" no menu. Só senti falta do WhatsApp dentro do painel.

## Resumo
A página da revenda é bonita, a letra é grande e o exemplo "Vendeu R$ 100, R$ 20 ficam com você" eu entendi de primeira. O que mais pesa é que, nas perguntas que mais me preocupam (preciso pagar, tem pedido mínimo, quando recebo, como o produto chega), aparece um texto entre colchetes do tipo "[Definir]". Para quem tem medo de golpe, isso parece site pela metade. Por dentro o painel é simples e o pedido mostra minha comissão na hora, o que gostei muito. Mas o catálogo, que é a coisa que eu mais uso, fica escondido num menu chamado "Arquivos".

## Notas (0 a 10)
- **Entendi o que é: 8** — Logo no começo diz que recebo um catálogo todo mês, mostro, vendo e ganho, e "Preciso ter estoque? Não" me tranquilizou.
- **Confio: 4** — Quatro das seis respostas do FAQ e a parte de "como e quando recebe" ainda estão com texto provisório entre colchetes, e a resposta sobre pagar fala em "taxa, se houver".
- **Cadastro fácil: 8** — São só quatro campos, a letra é grande e o botão é bem visível. Mas não diz o que acontece depois nem em quanto tempo me respondem.
- **Sei usar o painel: 7** — O "+ Novo pedido" é laranja e fácil de achar. Já o catálogo em "Arquivos" e o menu com 7 itens quebrando em várias linhas no celular me confundiram.
- **Sei quanto e quando vou ganhar: 6** — O quanto aparece no pedido e em Comissões. O quando fica só em "a equipe paga uma vez por mês", sem dia e sem dizer se é por Pix.

## O que funciona
- O exemplo "Vendeu **R$ 100**? **R$ 20** ficam com você" (`/revenda`, `src/app/revenda/page.tsx:141`) é simples e direto.
- "Preciso ter estoque? Não. Você vende pelo catálogo e a gente produz por encomenda." (`page.tsx:55`) tira o medo do "kit".
- O formulário é curto, tem letra grande e o botão laranja aparece bem no celular. O "ou chama direto: (11) 93407-0411" logo embaixo me deixa falar com uma pessoa (`FormCadastro.tsx:76`).
- Ao mandar o cadastro o WhatsApp já abre com a mensagem pronta (`FormCadastro.tsx:28`), que é onde eu me sinto em casa.
- As telas /entrar e /definir-senha são limpas e têm poucas palavras. Se o link vem quebrado, tem um "peça um novo no WhatsApp" (`definir-senha/FormSenha.tsx:19`).
- No novo pedido, cada produto aparece com o preço e, embaixo, "Sua comissão (20%): R$ X" muda na hora (`painel/pedidos/novo/NovoPedido.tsx:176`).
- Em Comissões a separação "a caminho / a receber / já recebido" é fácil de entender (`painel/comissoes/page.tsx:102-115`).
- O início do painel me chama pelo nome e tem os botões "Tirar dúvida" e "Mandar ideia" (`painel/page.tsx:154-167`).

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/revenda`, FAQ (`src/app/revenda/page.tsx:50`) | A resposta de "Preciso pagar pra começar?" é literalmente "[Não, o cadastro é gratuito / explicar a taxa, se houver]". | Essa é a minha primeira pergunta. Ler "taxa, se houver" me faz pensar que tem pegadinha, e eu desisto. | Responder com uma frase clara, como "Não. Você não paga nada pra começar e não precisa comprar kit." |
| 2 | crítico | `/revenda`, FAQ (`page.tsx:51,53,54`) | "Tem pedido mínimo?" responde "[Definir]", e prazo de produção e entrega também estão entre colchetes. | Sem isso eu não sei o que prometer pra cliente, e site com "[Definir]" parece abandonado ou golpe. | Preencher todas as respostas antes de divulgar o link. |
| 3 | alto | `/revenda`, cartão "Quanto você ganha" (`page.tsx:145`) | Abaixo do exemplo aparece "[Como e quando o revendedor recebe — ex.: repasse por Pix toda semana]". | É justamente o "quando eu recebo". Ver o texto de exemplo me deixa sem saber e desconfiada. | Escrever "Você recebe por Pix todo dia X do mês, pelos pedidos entregues no mês anterior". |
| 4 | alto | `/revenda` e FAQ "Como o cliente paga?" (`page.tsx:52`) | Diz "Por Pix ou em dinheiro", mas não diz pra quem: se eu cobro a cliente e repasso, ou se ela paga direto pra vocês. | Se eu tiver que receber e repassar, fico com medo de mexer no dinheiro dos outros ou de ficar no prejuízo se a cliente não pagar. | Explicar o caminho do dinheiro em um passo a passo curto. |
| 5 | alto | Painel, menu do revendedor (`src/app/painel/layout.tsx:50-58`) e Arquivos (`painel/arquivos/page.tsx:12`) | Não existe "Catálogo" no menu. Ele fica dentro de "Arquivos", na seção "Catálogo do mês". | A primeira coisa que eu ia procurar é "Catálogo". "Arquivos" parece coisa de computador e eu não clicaria ali. | Colocar no menu um item "Catálogo do mês" ou um botão grande no início, "Pegar o catálogo do mês". |
| 6 | alto | Painel, Arquivos (`painel/arquivos/page.tsx:80`) | O único jeito de pegar o catálogo é "Baixar", que abre o arquivo numa aba nova. Não tem um botão pra mandar direto no WhatsApp. | No celular eu me perco pra achar o que baixei e depois anexar no WhatsApp. | Botão "Mandar no WhatsApp" (compartilhar) e, se der, mostrar a imagem do catálogo na própria página. |
| 7 | médio | Painel, Comissões (`painel/comissoes/page.tsx:98`) | Diz "a equipe paga uma vez por mês", mas não diz o dia nem a forma (Pix?). | Eu preciso saber o dia pra me organizar. "Uma vez por mês" pode ser dia 1 ou dia 30. | Mostrar "Próximo pagamento: dia X, por Pix" junto do valor a receber. |
| 8 | médio | Cadastro, depois de enviar (`FormCadastro.tsx:66-69`) | A mensagem diz "Cadastro recebido! Abrimos o WhatsApp…", mas não diz que alguém vai aprovar, quanto tempo demora nem que vai chegar um link pra criar senha. | Eu ia ficar esperando sem saber se deu certo e se preciso fazer mais alguma coisa. | Acrescentar "A gente te chama no WhatsApp em até X dias e manda o link pra você entrar no painel". |
| 9 | médio | Cadastro, campo E-mail (`FormCadastro.tsx:58-60`) | O e-mail não é obrigatório, mas o texto diz que ele serve "pra acessar o painel". | Muita gente como eu quase não usa e-mail. Se eu pular, não sei se perco o painel. | Dizer claramente "se não tiver e-mail, tudo bem, a gente resolve pelo WhatsApp" ou deixar claro que é preciso. |
| 10 | médio | Painel no celular, menu (`painel/layout.tsx:50-58`, `components/painel/painel.css:304-306,563`) | São 7 itens de menu mais o nome e o "Sair". Abaixo de 700 px o menu quebra em várias linhas e ocupa a parte de cima da tela. | Na minha tela pequena e trincada fica cheio e eu não sei onde clicar. | Deixar no topo só o essencial (Início, Novo pedido, Catálogo, Comissões, Ajuda) e o resto num "Mais". |
| 11 | médio | Painel, letras pequenas (`components/painel/painel.css:12,109`) | O texto base do painel é 15 px e os rótulos ("comissão a receber", "← Pedidos") são 13 px em letras maiúsculas e cinza. | No meu celular eu forço a vista justo no rótulo que explica o número. | Usar pelo menos 16 px no texto e não deixar os rótulos importantes em maiúsculas cinzas. |
| 12 | médio | Página inicial `/` (`src/lib/site.ts:5-8`, `components/Hero.tsx:14`, `components/Ganhos.tsx:19-24`) | Se eu toco no logo da /revenda, caio na home, que mostra "[X%] de comissão" e "[R$ X]". Na /revenda estava 20%. | Ver dois números diferentes (um deles com colchetes) me faz desconfiar de tudo. | Usar o mesmo 20% em todas as páginas. |
| 13 | baixo | Painel, lista de pedidos e comissões (`painel/pedidos/page.tsx:92-93`, `painel/comissoes/page.tsx:120`) | No celular os pedidos aparecem numa tabela que tem que arrastar pro lado. | Eu não percebo que tem mais coluna e perco a comissão de cada pedido. | No celular, mostrar cada pedido como um cartão: cliente, status e quanto eu ganho. |
| 14 | baixo | Painel, menu "Conteúdos" (`painel/layout.tsx:56`) | O nome não diz o que tem lá dentro. | Eu não ia clicar. | Chamar de "Dicas de venda" ou de algo que diga pra que serve. |

## O que falta
1. Respostas de verdade no FAQ, principalmente "preciso pagar?", "pedido mínimo", "prazo" e "como chega".
2. Uma explicação curta do caminho do dinheiro: quem cobra a cliente, pra quem vai o Pix e como eu recebo minha parte.
3. O dia certo do pagamento da comissão e a forma (Pix), tanto na /revenda quanto no painel.
4. Um botão "Catálogo do mês" no menu ou no início, com "Mandar no WhatsApp".
5. Um botão "Falar no WhatsApp" dentro do painel, porque o "Tirar dúvida" responde só no painel e eu quase não ia entrar lá pra ver.
6. Na /revenda, um aviso do que acontece depois do cadastro (aprovação, prazo, link pra senha).
7. Algo que me dê confiança: CNPJ ou endereço do estúdio, fotos de produtos reais entregues ou depoimentos de outras revendedoras.
8. Preço de cada produto (ou uma faixa de preço) já na /revenda, pra eu saber se as pessoas do meu bairro conseguem comprar.
9. No painel, um passo a passo de "primeiro pedido" ou um vídeo curto pra quem nunca vendeu.

## Na minha voz
"Gostei, é bonito e entendi que ganho 20% sem precisar ter estoque. Mas quando fui ver se precisa pagar alguma coisa estava escrito '[explicar a taxa, se houver]' e aí eu travei, né? Parece que tem coisa escondida. E lá dentro eu procurei o catálogo e não achei, só depois vi que estava em 'Arquivos'."

## Perguntas que ficaram sem resposta
- Preciso pagar alguma coisa, agora ou depois? Tem taxa? Tenho que comprar kit ou mostruário?
- Tem pedido mínimo? Posso vender uma caneca só?
- A cliente paga pra mim ou pra vocês? Se ela não pagar, quem fica no prejuízo?
- Em que dia do mês recebo minha comissão, e por Pix?
- Quanto tempo leva pra ficar pronto e como chega na casa da minha vizinha? Tem frete? Quem paga?
- Quanto custa cada caneca pra cliente? Só fiquei sabendo o preço dentro do painel.
- Depois que eu mandar o cadastro, quanto tempo demora pra me aprovarem? Quem vai me chamar?
- Se eu não tiver e-mail, consigo usar o painel?
- A cliente pode escolher a arte ou colocar foto e nome? Isso muda o preço?
