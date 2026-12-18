# Juliana Matos (cliente procurando presente) — avaliação

**Quem sou:** Juliana, 29 anos, de São Paulo. Cheguei pelo link da bio do Instagram, no celular, querendo uma caneca com uma piada interna para o aniversário da minha melhor amiga, que é daqui a 10 dias.
**O que eu tentei fazer:**
- ⚠️ Entrar pela home e entender se dá pra comprar aqui: no começo achei que sim, mas logo vi que o site é pra quem quer revender. E em nenhum lugar diz se eu posso comprar.
- ❌ Achar produtos, preço, frase ou foto minha, prazo, entrega e pagamento: só achei os tipos de produto, e nas fotos aparece escrito "Foto: caneca".
- ⚠️ Fazer o pedido: o único caminho que sobra é chamar no WhatsApp do rodapé. Todos os botões me levam pro cadastro de revendedor.
- ❌ Achar algo que me dê segurança (avaliações, fotos de clientes, endereço, CNPJ, troca): não tem nada disso.
- ❌ Usar o blog pra escolher: está vazio.

## Resumo
O título da home me fisgou: "Caneca personalizada tem em toda esquina. Exclusiva, só aqui." Era exatamente o que eu procurava. Mas na linha logo abaixo já aparece "Revenda presentes…", e todos os botões viram "Quero ser revendedor(a)", "Quero revender" e "Quero receber o catálogo". Em nenhum lugar o site diz se uma pessoa comum pode comprar, quanto custa, quanto tempo demora, se dá pra colocar a minha frase, nem como pagar. As fotos são quadrados escritos "Foto: …", e ainda aparecem coisas como "[X%]", o que dá cara de site em construção e me deixa insegura. No fim, eu mandaria mensagem no WhatsApp na sorte, ou voltaria pro Instagram.

## Notas (0 a 10)
- **Entendi que posso comprar: 2.** O site inteiro fala com quem quer revender. Não vi nenhuma frase do tipo "quer comprar pra você?".
- **Achei produto e preço: 2.** Sei que tem canecas, almofadas, chaveiros, chinelos e squeezes (e, na /revenda, 5 modelos de caneca), mas não vi preço nenhum nem foto de verdade.
- **Sei o prazo: 0.** Não fala de prazo em lugar nenhum. Na /revenda a resposta sobre produção ainda está "[X dias úteis…]".
- **Caminho para comprar: 3.** Tem o WhatsApp no rodapé, e é por ali que eu chegaria. Mas o botão grande me leva a um formulário de revendedor, e eu não sei se me atenderiam como cliente.
- **Confiança: 2.** Não tem avaliação, foto de cliente, CNPJ, endereço nem política de troca, e os textos pela metade ("[X%]", "[REGRAS DA COMISSÃO]") me deixam com o pé atrás.

## O que funciona
- O título da home é ótimo pra mim: "exclusiva, só aqui" é exatamente o que eu quero dar de presente (`src/components/Hero.tsx:10`).
- O visual é bonito, alegre, e combina com o Instagram. No celular fica tudo legível.
- A faixa com "canecas, almofadas, chaveiros, chinelos, squeezes, kits para empresas" me mostra rápido o que vocês fazem.
- O WhatsApp e o Instagram aparecem no rodapé de todas as páginas, então pelo menos tem com quem falar.
- Na /revenda a parte dos modelos de caneca (Clássica, De chopp, Com colher, Coração, De alumínio) é a coisa mais próxima de uma "vitrine" que eu achei.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/` (Hero, Header, Cadastro), `src/components/Hero.tsx:17`, `src/components/Header.tsx:30` | Todos os botões principais são de revenda ("Quero revender", "Quero ser revendedor(a)"). Não tem nenhuma opção pra quem quer comprar, e o título da aba diz "Seja revendedor(a)". | Em menos de 10 segundos eu senti que não era pra mim e pensei em fechar. Me senti empurrada a virar revendedora. | Pôr um caminho visível pra cliente, logo no topo: "Quer um presente? Peça pelo WhatsApp" ou "Encontre um revendedor". |
| 2 | crítico | `/` seção Catálogos, `src/components/Catalogos.tsx:35`, `:55`, `:80` | "Ver catálogo de dezembro" não abre catálogo nenhum: desce pro formulário de cadastro de revendedor. | Eu cliquei achando que ia ver produtos e preços. Me senti enganada. | O botão tem que abrir o catálogo de verdade (ou uma prévia dele). Se não puder, o texto deveria dizer o que o botão faz. |
| 3 | crítico | `/` e `/revenda` | Não tem preço, prazo, forma de entrega nem informação sobre personalizar com frase ou foto minha. | Com 10 dias até o aniversário, sem prazo eu não arrisco. | Mostrar "a partir de R$ …", "fica pronto em X dias", "entregamos em São Paulo / enviamos pra…" e "você manda a frase ou a foto". |
| 4 | alto | `/` Produtos e Hero, `src/components/Produtos.tsx:15-59`, `src/components/Hero.tsx:59-90` | No lugar das fotos aparecem quadrados escritos "Foto: caneca", "Foto: almofada"… | Eu quero ver como a caneca fica antes de pagar. Sem foto parece um site falso ou abandonado. | Colocar fotos reais dos produtos, e de preferência de clientes recebendo. |
| 5 | alto | `/` Hero e Ganhos, `src/lib/site.ts` | Aparece "[X%] de comissão", "[REGRAS DA COMISSÃO]", "[R$ 500]", "[R$ X]". Na /revenda também ("[Definir]", "[Entrega / retirada / envio, e onde]"). | Passa a sensação de que a loja não está pronta, e aí eu não confio em pagar. | Preencher os textos ou esconder esses trechos até ficarem prontos. |
| 6 | alto | `/` e `/revenda` (rodapé) | Não tem CNPJ, endereço, avaliações, foto de cliente nem política de troca. | Vou pagar adiantado por algo feito sob encomenda. Preciso saber que é uma empresa de verdade. | Pôr no rodapé CNPJ, cidade e política de troca, e uma seção de depoimentos com fotos. |
| 7 | médio | `/revenda` FAQ, `src/app/revenda/page.tsx:52` | A única informação de pagamento é "Por Pix ou em dinheiro", e está numa FAQ pra revendedor. Não fala de cartão. | Eu queria saber se posso parcelar no cartão, e só achei isso num lugar que não era pra mim. | Dizer as formas de pagamento num lugar visível pra cliente. |
| 8 | médio | rodapé, link do WhatsApp | O WhatsApp do rodapé abre a conversa em branco. O do formulário já vem com "Quero ser revendedor(a)". | Eu não sei o que escrever, nem se vão me atender como cliente ou achar que eu quero revender. | Ter um link "Quero encomendar um presente" com uma mensagem pronta tipo "Oi! Quero uma caneca personalizada pra presente". |
| 9 | médio | `/blog`, `src/app/blog/page.tsx:36` | O blog está vazio: "Os primeiros posts estão chegando". | Esperava ideias de presente. Abri e não tinha nada. | Publicar alguns posts de "ideias de presente" antes de pôr o link no menu, ou esconder o link até lá. |
| 10 | baixo | `/` menu no celular | O menu ocupa o topo inteiro, com o botão "Quero revender" grande, antes do título. | Já é a primeira coisa que eu vejo e reforça que o site não é pra mim. | No celular, um menu mais compacto com um botão de contato neutro. |

## O que falta
1. Um caminho claro pra quem quer **comprar**: "peça pelo WhatsApp", "fale com um revendedor perto de você" ou, mais pra frente, uma loja.
2. **Preço** dos produtos, nem que seja "a partir de".
3. **Prazo** de produção e de entrega, de preferência com "pedidos até dia X chegam antes do Natal / da data".
4. Explicar a **personalização**: posso mandar minha frase? Foto? Vocês me mostram a arte antes?
5. **Formas de pagamento** (Pix, cartão, parcelamento) num lugar que a cliente vê.
6. **Entrega**: vocês entregam em São Paulo? Mandam pelos Correios? Tem retirada?
7. **Prova de que é confiável**: fotos reais, avaliações, CNPJ, endereço, política de troca.
8. **Galeria de artes**, pra eu ter ideia do estilo antes de pedir.
9. Posts no blog com ideias de presente por ocasião (aniversário, amiga, namorado).

## Na minha voz
"Amei a ideia de uma caneca que ninguém mais tem, mas o site inteiro fala pra eu virar revendedora e eu só quero um presente! Não achei preço, prazo nem uma foto de verdade, e com 10 dias pro aniversário não dá pra arriscar. Acho que vou mandar mensagem no WhatsApp perguntando, mas se demorarem pra responder eu compro em outro lugar."

## Perguntas que ficaram sem resposta
- Eu, como cliente, posso comprar direto com vocês, ou só por um revendedor? Como acho um?
- Quanto custa uma caneca personalizada?
- Posso pôr a minha própria frase (a piada interna) ou foto, ou só as artes do catálogo?
- Vocês me mostram a arte antes de produzir?
- Quanto tempo leva pra ficar pronta e chegar? Dá pra ter em 10 dias?
- Vocês entregam em São Paulo? Quanto é o frete?
- Aceitam cartão? Dá pra parcelar?
- E se a caneca chegar quebrada ou com erro, como fica a troca?
- Quem são vocês: tem CNPJ, endereço, avaliações de outras clientes?
- O que tem no "catálogo de dezembro"? Por que o botão não me mostra?
