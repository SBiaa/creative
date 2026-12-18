# Cliente desconfiado (Roberto Nunes, 61) — avaliação

**Quem sou:** Roberto, 61 anos, aposentado de Campinas. Já caí num golpe de "pirâmide de catálogo" e agora desconfio de tudo. Leio no celular com a letra no maior tamanho.
**O que eu tentei fazer:**
- ❌ Descobrir quem está por trás (nome da empresa, CNPJ, endereço, fotos da equipe, desde quando existe)
- ❌ Achar as letras miúdas: se precisa pagar, se tem taxa ou meta, o que fazem com meus dados
- ⚠️ Ver se os contatos são de verdade: tem WhatsApp e Instagram, mas não tem e-mail nem resposta para "e se der problema?"
- ⚠️ Ler o FAQ de cima a baixo: li, mas metade das respostas está entre colchetes, sem resposta
- ⚠️ Ler tudo com letra grande: o grosso dá pra ler, mas tem muita letrinha miúda e clara, e aumentar a letra do celular não muda nada no site

## Resumo
O site é bonito e alegre e parece feito com capricho, mas não me diz **quem é a empresa**. Não tem CNPJ, endereço, foto de ninguém nem "desde quando". O que mais me assustou foi o FAQ: na pergunta "Preciso pagar pra começar?" a resposta que aparece é "[Não, o cadastro é gratuito / explicar a taxa, se houver]". Pra quem já caiu em golpe, isso parece que a taxa existe e ainda não decidiram como contar. Na página inicial a comissão aparece como "[X%]" e o exemplo como "[R$ X]", e na página de revenda aparece 20%. Fico sem saber qual vale. Pedem meu nome, meu WhatsApp, minha cidade e meu e-mail e não dizem o que fazem com isso. Do jeito que está, eu não me cadastraria.

## Notas (0 a 10)
- **Sei quem é a empresa: 2** — só aparecem o nome "!Creative studio", um Instagram e um telefone. Não tem CNPJ, endereço, equipe nem história.
- **Regras transparentes: 2** — as perguntas mais importantes (pagar pra começar, pedido mínimo, prazo, entrega, como recebo) estão com colchetes no lugar da resposta, e a comissão muda de uma página pra outra.
- **Contato confiável: 5** — o WhatsApp com número e o Instagram passam alguma segurança, mas não tem e-mail, horário de atendimento nem um caminho pra quando dá problema.
- **Cuidado com meus dados: 1** — o formulário pede quatro dados pessoais e não existe política de privacidade nem uma frase dizendo pra que servem.
- **Consigo ler: 6** — os títulos e os textos principais são grandes. Os textos de apoio, as etiquetas e o rodapé são miúdos e clarinhos, e aumentar a letra do celular não mexe neles.

## O que funciona
- O número de WhatsApp aparece escrito por inteiro, (11) 93407-0411, e não é só um botão. Isso passa a ideia de que tem gente do outro lado.
- O Instagram @s7.creative aparece no rodapé, então dá pra ir lá conferir se a loja existe e se tem clientes.
- "Preciso ter estoque? Não… a gente produz por encomenda" (`/revenda`, `src/app/revenda/page.tsx:55`) responde uma desconfiança minha: não preciso comprar nada antes.
- "Como o cliente paga? Por Pix ou em dinheiro" está respondido de forma clara.
- Na `/revenda` tem fotos de verdade das canecas, e isso ajuda a acreditar que o produto existe.
- Na `/revenda` o exemplo "Vendeu R$ 100, R$ 20 ficam com você" é simples de entender.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/revenda`, FAQ (`src/app/revenda/page.tsx:50`) | "Preciso pagar pra começar?" é respondida com "[Não, o cadastro é gratuito / explicar a taxa, se houver]" | É a primeira coisa que eu pergunto. Do jeito que está, parece que tem taxa escondida, igual ao golpe em que eu caí. | Responder sem rodeio, por exemplo: "Não. O cadastro é grátis, não tem taxa, mensalidade nem meta." |
| 2 | crítico | `/revenda`, FAQ (`src/app/revenda/page.tsx:51,53,54`) | Pedido mínimo, prazo de produção e forma de entrega estão com "[Definir]", "[X dias úteis…]" e "[Entrega / retirada / envio, e onde]" | Metade do FAQ está sem resposta. Parece um site feito às pressas ou que esconde coisas. | Preencher tudo antes de publicar ou tirar as perguntas que ainda não têm resposta. |
| 3 | crítico | `/` Hero, Como funciona e Ganhos (`src/lib/site.ts:5-8`, `src/components/Hero.tsx:14`, `src/components/Ganhos.tsx:14-23`, `src/components/ComoFunciona.tsx:39`) | A página inicial mostra "[X%] de comissão", "[REGRAS DA COMISSÃO]" e "Ex.: vendeu [R$ 500] no mês, recebe [R$ X]" | O dinheiro, que é o principal, está com X no lugar do número. Na `/revenda` aparece 20%. Qual das duas vale? | Colocar o mesmo número (20%) e a mesma regra nas duas páginas. |
| 4 | crítico | Todas as páginas, rodapé (`src/components/Footer.tsx`, `src/app/revenda/page.tsx:~220`) | Não tem CNPJ, razão social, endereço, cidade nem "desde quando" em lugar nenhum | Sem isso eu não sei com quem estou lidando nem tenho a quem reclamar. | Colocar no rodapé o CNPJ, a razão social, a cidade e o endereço (ou pelo menos a cidade do estúdio). |
| 5 | crítico | Formulários de `/` (`src/components/Cadastro.tsx`) e `/revenda` (`src/components/revenda/FormCadastro.tsx`) | Pedem nome, WhatsApp, cidade e e-mail sem dizer pra que servem. Não existe política de privacidade (`/privacidade` dá página não encontrada). | Já me ligaram de tudo quanto é lugar depois de cadastro. Quero saber se vão vender meu número. | Colocar uma frase embaixo do botão ("Usamos seus dados só pra te mandar o catálogo, sem repassar a ninguém") e um link para uma página de privacidade (LGPD). |
| 6 | alto | `/revenda`, Quanto você ganha (`src/app/revenda/page.tsx:145`) | Aparece o texto "[Como e quando o revendedor recebe — ex.: repasse por Pix toda semana]" | Não sei quando nem como o dinheiro chega na minha mão. | Escrever de verdade: quando paga, por qual meio e a partir de quando conta. |
| 7 | alto | `/` Hero e Produtos (`src/components/Hero.tsx:59,75,90`, `src/components/Produtos.tsx`) e Cadastro (`src/components/Cadastro.tsx:47`) | No lugar das fotos aparecem quadros escritos "Foto: caneca", "Foto: almofada", "Capa do catálogo", "Foto: unboxing" | Parece site de mentira, montado e largado. Logo na entrada eu já desconfio. | Pôr fotos reais (como as da `/revenda`) ou tirar esses quadros. |
| 8 | alto | `/` Catálogos (`src/components/Catalogos.tsx:35,55`) | "Ver catálogo de dezembro" não mostra catálogo nenhum: leva pro formulário de cadastro | Parece isca: prometem uma coisa e pedem meus dados. | Abrir o catálogo de verdade (um PDF ou algumas páginas), ou mudar o botão para "Receber o catálogo". |
| 9 | médio | `/revenda`, Quanto você ganha (`ContaAte`, `src/app/revenda/page.tsx:134`) | O número da comissão começa em 0 e vai subindo. Na captura do computador ficou "0%". | Num computador velho e lento eu posso ver "0% de lucro". | Mostrar o 20% já de cara, sem animação. |
| 10 | médio | Todas as páginas (`src/app/globals.css`, `src/app/revenda/revenda.css`) | As letras têm tamanho fixo, então aumentar a letra do celular não muda nada. As etiquetas de máquina de escrever ("a partir de 20% de lucro por pedido", "REVENDA !CREATIVE", rodapé) são pequenas e claras. | Eu uso a letra no máximo e mesmo assim tenho que apertar os olhos. | Fazer as letras acompanharem o tamanho escolhido no celular e escurecer e aumentar os textos pequenos. |
| 11 | médio | `/blog` | Só aparece "Os primeiros posts estão chegando. Volte logo!" | Blog vazio passa a impressão de empresa que acabou de abrir. | Publicar alguns posts ou tirar o Blog do menu até ter conteúdo. |
| 12 | baixo | `/revenda`, Como funciona (celular) | Os passos ficam cortados na lateral ("arrasta pro lado →") | Não sei arrastar direito e pensei que o texto estava quebrado. | No celular, mostrar os passos um embaixo do outro. |

## O que falta
1. Uma parte "Quem somos": quem são as pessoas, foto do estúdio e de quem faz, cidade e desde quando existem.
2. CNPJ, razão social e endereço no rodapé.
3. Uma política de privacidade e uma frase junto do formulário dizendo o que fazem com meus dados.
4. Termos da revenda por escrito: sem taxa, sem meta, sem pedido mínimo (ou qual é), como e quando a comissão é paga, e o que acontece se eu quiser parar.
5. "E se der problema?": troca, defeito, atraso e quem paga o frete.
6. Um e-mail de contato e o horário de atendimento do WhatsApp.
7. Depoimentos de revendedores e clientes de verdade, com nome e cidade.
8. Um catálogo que dê pra ver antes de me cadastrar.

## Na minha voz
"Achei bonito, viu? Mas quando cheguei em 'Preciso pagar pra começar?' e vi aquela resposta entre colchetes, eu fechei. Já vi esse filme. Me diz o CNPJ, me diz onde vocês ficam e escreve com todas as letras que não tem taxa, aí sim eu chamo no WhatsApp."

## Perguntas que ficaram sem resposta
- Preciso pagar alguma coisa, agora ou depois? Tem mensalidade ou meta?
- Qual é a comissão de verdade: o "[X%]" da página inicial ou os 20% da página de revenda?
- Quando e como eu recebo a comissão?
- Tem pedido mínimo? Quanto tempo demora a produção e como o produto chega?
- Qual é o CNPJ e onde fica a empresa? Desde quando ela existe?
- O que vocês fazem com meu nome, telefone, cidade e e-mail? Repassam pra alguém?
- Se a caneca chegar quebrada ou errada, quem resolve, e como?
- Se eu quiser parar de revender, tem multa ou alguma obrigação?
- Como eu compro uma caneca pra minha neta sem virar revendedor?
