# Patrícia Almeida (RH, compradora corporativa): avaliação

**Quem sou:** coordenadora de RH de uma empresa de tecnologia com 220 pessoas em SP. Preciso de 60 kits de boas-vindas por trimestre e de 250 brindes de fim de ano com logo e nome, comprados via setor de compras.
**O que eu tentei fazer:**
- Entender, chegando pela home, se vocês atendem empresas: ⚠️ com dificuldade. Só vejo "kits para empresas" na faixa e um catálogo "empresas", mas a página fala com quem quer revender.
- Achar catálogo corporativo, mínimo, preço por volume, prazo, personalização, prova de arte, embalagem e entrega em vários endereços: ❌ não consegui.
- Pedir um orçamento como empresa: ❌ não consegui. O único formulário é para virar revendedora, e o outro caminho é o WhatsApp.
- Achar CNPJ, razão social e endereço para cadastrar o fornecedor: ❌ não consegui.
- Avaliar se compraria via revendedor: ⚠️ dá para entender que essa é a ideia, mas para o meu setor de compras isso complica.

## Resumo
O site é bonito e transmite cuidado com a arte, e a tal "foto: kit empresa" com a legenda "kit de boas-vindas" me deixou animada na primeira tela. Só que a página inteira fala com quem quer revender e ganhar comissão, não com quem quer comprar. O botão "Ver catálogo empresas" me leva a um formulário chamado "Bora revender com a gente?", o que me faz achar que entrei no lugar errado. Faltam todos os dados que meu setor de compras pede: CNPJ, nota fiscal, prazo, quantidade mínima, preço por volume. Do jeito que está, eu não consigo nem abrir um processo de cotação. Volto para o Google e procuro outro fornecedor.

## Notas (0 a 10)
- **Atende empresas?** 3: a palavra "empresas" aparece em três lugares pequenos, mas não existe nenhuma seção ou página para empresas.
- **Informação para orçar:** 1. Não há preço, mínimo, prazo, nem nada sobre logo, nome ou embalagem, e no FAQ da revenda o mínimo e o prazo aparecem como "[Definir]" e "[X dias úteis…]".
- **Canal de orçamento:** 2. Para empresa só sobra o WhatsApp, que meu setor de compras não aceita como orçamento formal.
- **Credibilidade como fornecedor:** 2. Não tem CNPJ, endereço, cases de clientes nem fotos reais (vejo "Foto: caneca", "Capa do catálogo"), e o "[X%]" na home passa a impressão de site inacabado.
- **Processo de compra:** 1. Não sei quem me fatura, como aprovo a arte nem como pago, já que o FAQ só fala em "Pix ou em dinheiro".

## O que funciona
- O visual é caprichado e passa a ideia de "presente exclusivo, não genérico". Isso é exatamente o que eu quero para um kit de boas-vindas.
- A polaroid "kit de boas-vindas" logo no topo da home (Hero, `src/components/Hero.tsx:80-90`) fala comigo de cara.
- A faixa com "kits para empresas" (`src/components/Hero.tsx:106`) e a capa "catálogo · empresas / Onboarding e brindes" (`src/components/Catalogos.tsx:40-58`) mostram que o produto existe.
- O WhatsApp e o Instagram estão fáceis de achar no rodapé, o que serve pelo menos para um primeiro contato.
- A variedade de produtos (caneca, squeeze, chaveiro, almofada) cobre bem um kit de onboarding.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/` botão "Ver catálogo empresas" (`src/components/Catalogos.tsx:55`) | Leva para `#cadastro`, um formulário "Bora revender com a gente?" que pede nome, WhatsApp e "Onde você vai revender". | Eu cliquei para ver produtos e caí num cadastro de revendedora. Desisto ali. | Abrir o catálogo empresas de verdade (PDF ou página) ou levar a um formulário de orçamento para empresas. |
| 2 | crítico | `/` e `/revenda` inteiros | Não existe canal B2B: nenhum "Para empresas", nenhum formulário de orçamento com CNPJ, quantidade e prazo. | Meu setor de compras precisa de um pedido de cotação formal, e WhatsApp não serve. | Criar uma seção ou página "Para empresas" com formulário (empresa, CNPJ, quantidade, data de entrega, produtos, upload do logo). |
| 3 | crítico | Rodapé de `/` e `/revenda` (`src/components/Footer.tsx`) | Não há CNPJ, razão social, endereço nem e-mail comercial. | Não consigo cadastrar vocês como fornecedor nem checar se a empresa é séria. | Colocar no rodapé razão social, CNPJ, cidade/endereço e e-mail comercial. |
| 4 | alto | Título da aba e da home (`src/app/layout.tsx:24`, Hero `src/components/Hero.tsx:117-123`) | O título é "Seja revendedor(a)" e o texto e os botões do topo falam só em revender e comissão. | Vindo do Google por "kit boas-vindas personalizado", acho que o site não é para mim. | Dar no topo uma segunda porta clara: "Sou empresa: quero kits e brindes". |
| 5 | alto | `/revenda` FAQ (`src/app/revenda/page.tsx:51-54`) | "Tem pedido mínimo? [Definir]", "[X dias úteis…]", "[Entrega / retirada / envio…]", "Por Pix ou em dinheiro". | Prazo e entrega são o que eu mais preciso saber. Colchetes e "dinheiro" parecem amadorismo para uma compra corporativa. | Preencher e criar um FAQ para empresas: prazo para 250 unidades, nota fiscal, boleto/faturamento, entrega em vários endereços. |
| 6 | alto | `/` Hero e Ganhos (`src/lib/site.ts:5-8`) | Aparecem "[X%]", "[REGRAS DA COMISSÃO]", "[R$ 500]" na tela. | Fornecedor com site incompleto me dá medo de atrasar meu fim de ano. | Preencher antes de divulgar. |
| 7 | médio | `/` Catálogos, Produtos e Hero | Só há espaços de foto ("Capa do catálogo", "Foto: kit empresa"). | Preciso ver um kit pronto com logo de empresa para convencer minha diretora. | Fotos reais de kits corporativos, com marca e nome personalizados. |
| 8 | médio | `/blog` | "Os primeiros posts estão chegando." | Era um bom lugar para cases de empresas, mas está vazio. | Publicar cases de onboarding e de brindes de fim de ano. |
| 9 | baixo | `/` Como funciona (`src/components/ComoFunciona.tsx:29`) e PorQue (`src/components/PorQue.tsx:6`) | "Vende pra pessoas e empresas" fala comigo como se eu fosse vender, não comprar. | Reforça que não sou o público. | Ajustar o texto ou separar as duas audiências. |

## O que falta
1. Uma página "Para empresas" com formulário de orçamento: razão social, CNPJ, quantidade, data de entrega, produtos e envio do logo.
2. Dados fiscais e institucionais: CNPJ, razão social, endereço, e-mail comercial e emissão de nota fiscal.
3. Tabela ou faixas de preço por volume e quantidade mínima.
4. Prazo de produção garantido por volume (por exemplo, para 250 unidades) e uma data limite para pedidos de fim de ano.
5. Processo de aprovação de arte: mockup e prova digital antes de produzir, personalização com nome por pessoa (lista em planilha).
6. Opções de embalagem e de kit montado (caixa, tag, cartão) e entrega em vários endereços, já que hoje muita gente trabalha remoto.
7. Pagamento corporativo: boleto, faturamento em 28 dias.
8. Cases e logos de empresas atendidas, com fotos reais.
9. Clareza sobre quem me vende: se for um revendedor, quem emite a nota e quem responde pelo prazo.

## Na minha voz
"Achei lindo, de verdade, mas eu cliquei em 'catálogo empresas' e o site me perguntou onde eu ia revender. Eu não quero revender, quero comprar 250 canecas com o logo da firma e o nome de cada um, com nota e prazo. Sem CNPJ e sem um formulário de orçamento, compras não me deixa nem cadastrar vocês. E comprar por uma revendedora até pode ser, mas aí quem me dá a nota fiscal e quem garante a entrega?"

## Perguntas que ficaram sem resposta
- Vocês vendem direto para empresa ou só por revendedor? Se for por revendedor, quem emite a nota fiscal?
- Qual o CNPJ e a razão social? Emitem NF-e?
- Qual a quantidade mínima e qual o preço unitário para 60 e para 250 unidades?
- Qual o prazo para 250 peças personalizadas com nome individual? Até quando posso pedir para entregar antes do Natal?
- Consigo aprovar uma prova de arte com nosso logo antes de produzir?
- Vocês montam o kit (caixa, cartão) e entregam em vários endereços?
- Aceitam boleto ou faturamento? O FAQ fala só em Pix ou dinheiro.
- Quais empresas já compraram de vocês? Tem fotos de kits reais?
- O que tem dentro do "catálogo empresas"? Não consegui abrir.
