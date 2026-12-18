# Rafael Lins (UX de conversão e UX writing) — avaliação

**Quem sou:** especialista em CRO e UX writing, já otimizei landings de recrutamento de revendedores de cosméticos e infoprodutos; leio cada bloco perguntando "isso aproxima ou afasta a pessoa do botão?".
**O que eu tentei fazer:**
- ⚠️ Entender em 5 segundos o que é, pra quem é e o que fazer (home e /revenda): o /revenda passa; a home passa, mas o número que importa aparece como "[X%]".
- ❌ Achar uma proposta de valor com números concretos na home: comissão, regras e exemplo de ganho são todos placeholders.
- ⚠️ Achar prova e confiança: /revenda tem fotos reais dos produtos; a home tem só caixas "Foto: caneca"; não há depoimentos nem quem está por trás em lugar nenhum.
- ❌ Ter as objeções respondidas (custo pra começar, pedido mínimo, prazo, entrega, como recebe): 4 das 6 respostas do FAQ e a forma de recebimento são placeholders.
- ✅ Encontrar e seguir o CTA principal: "Quero revender" está no topo, no hero e leva ao formulário nas duas páginas.
- ⚠️ Avaliar o formulário e o que acontece depois: curto e bom no /revenda; na home não mostra erro e nenhum dos dois diz quando alguém vai responder.
- ⚠️ Decidir qual página é a porta de entrada: as duas disputam o mesmo público, a home não tem link para o /revenda e a comissão aparece de jeitos diferentes nas duas.

## Resumo
O /revenda é uma boa landing de recrutamento: a promessa é clara ("Presente exclusivo, só você"), tem fotos reais, um número concreto (20%, com o exemplo "vendeu R$ 100, R$ 20 ficam com você") e um formulário curto que leva ao WhatsApp. O que derruba a conversão é a parte de confiança. As perguntas que decidem se a pessoa se cadastra (preciso pagar? tem pedido mínimo? quando recebo? como chega?) estão com respostas entre colchetes visíveis ao público, e isso lê como "site inacabado" ou, pior, "golpe". A home tem o mesmo problema mais forte: 11 caixas de foto vazias, "[X%] de comissão" no hero e "[REGRAS DA COMISSÃO]" no bloco de ganhos. Hoje a home recruta pior que o /revenda e compete com ele. Antes de qualquer ajuste fino, preencham os placeholders e decidam o papel de cada página.

## Notas (0 a 10)
- **Clareza em 5 segundos — 7:** o hero do /revenda diz o que é, pra quem e o que fazer; o da home também, mas o benefício central aparece como "[X%]".
- **Proposta de valor — 6:** a diferenciação "arte exclusiva x caneca de esquina" é forte e bem desenhada; falta preço de venda, ticket médio e um ganho mensal realista.
- **Prova e confiança — 3:** fotos reais no /revenda e nada mais: nenhum depoimento, nenhum rosto, nenhum CNPJ ou endereço, e placeholders à vista.
- **Tratamento de objeções — 2:** das 6 perguntas do FAQ, 4 estão "[Definir]" ou entre colchetes, e "como recebo" também.
- **CTAs — 6:** o CTA principal é consistente e repetido, mas o texto muda a cada bloco, os botões "Ver catálogo" enganam (levam ao formulário) e a home não aponta para o /revenda.
- **Formulário — 6:** são poucos campos e o WhatsApp abre na hora; mas não há expectativa de resposta, a home ignora erros e o WhatsApp abre antes da validação.
- **Texto e tom — 7:** o tom informal ("Bora", "arrasta pro lado", "chama direto") combina com quem vende pelo celular; peca na mistura de "lucro" e "comissão" e em algumas frases genéricas.

## O que funciona
- Headline do /revenda: "Caneca de esquina todo mundo vende. Presente exclusivo, só você." É contraste direto e memorável, e a comparação visual entre a caneca genérica e a !Creative prova a frase (`src/app/revenda/page.tsx:81-83`, `HeroCanecas`).
- Fotos reais por modelo na vitrine do /revenda (`src/components/revenda/VitrineProdutos.tsx`): é a maior prova que o site tem hoje.
- Ganho traduzido em reais: "Vendeu R$ 100 em produtos? R$ 20 ficam com você." (`page.tsx:141-142`). É o formato certo.
- "Preciso ter estoque? Não…" (`page.tsx:55`) é a melhor resposta do FAQ e mata a maior objeção do público de renda extra.
- O formulário do /revenda é curto: são 3 campos obrigatórios, o e-mail é opcional e explica pra que serve, e tem fallback "ou chama direto" (`src/components/revenda/FormCadastro.tsx`).
- O cadastro abre o WhatsApp já com a mensagem pronta: é o canal natural do público e a conversa começa quente.
- CTA fixo no topo do /revenda ("Quero revender") e repetido no hero.
- O tom de voz é consistente e próximo ("Bora fazer parte do !Creative?", "explica tudo direitinho").

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/revenda` FAQ, `src/app/revenda/page.tsx:50-54` | Respostas públicas: "[Não, o cadastro é gratuito / explicar a taxa, se houver]", "[Definir]" (pedido mínimo), "[X dias úteis depois da confirmação do pedido]", "[Entrega / retirada / envio, e onde]". | São exatamente as objeções que fazem a pessoa desistir. Ver colchetes no lugar da resposta sobre dinheiro faz pensar "tem taxa escondida" ou "é golpe". | Preencher antes de qualquer divulgação. Se ainda não há definição, tirar a pergunta em vez de mostrar o colchete. |
| 2 | crítico | `/revenda` bloco "Quanto você ganha", `page.tsx:145` | Aparece "[Como e quando o revendedor recebe — ex.: repasse por Pix toda semana]". O exemplo ainda contradiz a regra real (comissão a receber na entrega e paga no mês). | "Quando eu recebo?" é a segunda pergunta de quem busca renda extra. Um exemplo de "Pix toda semana" que não vale gera cobrança e desconfiança depois. | "Sua comissão entra assim que o pedido é entregue e é paga uma vez por mês, por Pix." (ajustar ao combinado real). |
| 3 | crítico | Home, `src/lib/site.ts:5-8` usado em `Hero.tsx:14`, `ComoFunciona.tsx:39`, `Ganhos.tsx:14,19,23-24` | No público aparecem "[X%] de comissão" (hero), "[X%] de cada pedido é seu" (passo 4), "[REGRAS DA COMISSÃO]", o número grande "[X%]" e "Ex.: vendeu [R$ 500] no mês, recebe [R$ X]". | O principal argumento de venda da home está vazio em 5 lugares, um deles na primeira dobra. Quem chega pela home não tem motivo numérico pra se cadastrar. | Preencher `site.ts` com 20%, regras e exemplo (vendeu R$ 500 → R$ 100). Usar a mesma fonte no /revenda, que hoje tem o 20% fixo em `page.tsx:17`. |
| 4 | crítico | Home: Hero (`Hero.tsx:59,75,90`), Produtos (`Produtos.tsx:86`), Catálogos (`Catalogos.tsx:28,48`), Cadastro (`Cadastro.tsx:47`) | 11 caixas de foto vazias com o texto "Foto: caneca", "Capa do catálogo", "Foto: unboxing". Em celular, os 5 produtos viram uma coluna enorme de caixas vazias. | Num negócio que vende arte exclusiva, não mostrar a arte é o oposto da proposta. Parece site em construção. | Usar as fotos reais que já existem em `/public/revenda/` (as mesmas da vitrine). Até lá, esconder os blocos Produtos e Catálogos da home. |
| 5 | alto | Home `Catalogos.tsx:35,55,80` | "Ver catálogo de dezembro" e "Ver catálogo empresas" levam ao formulário, não a um catálogo. | Promessa quebrada: a pessoa clica pra ver e cai num formulário. Isso queima confiança justamente com quem estava interessado. | Mostrar uma prévia real (3 a 4 páginas ou um PDF leve) ou trocar o texto por "Quero receber o catálogo de dezembro". |
| 6 | alto | Home x /revenda (`src/app/page.tsx`, `Header.tsx:30`) | As duas páginas recrutam revendedor com headline, "Por que" e "Como funciona" quase iguais. A home não tem nenhum link para o /revenda (só o blog aponta pra lá, `blog/[slug]/page.tsx:42`). | Dois funis paralelos dividem o tráfego e o da home converte pior (placeholders, sem fotos). Cliente final e empresa não têm porta nenhuma. | Fazer do /revenda a única porta de recrutamento (todo "Quero revender" da home leva pra lá) e usar a home pra quem quer comprar ou pedir orçamento para a empresa, com WhatsApp. |
| 7 | alto | Comissão inconsistente: home "comissão" (`Hero.tsx:14`); /revenda "a partir de 20% de lucro por pedido" e "no mínimo" (`page.tsx:93,137`) | Uma página diz "comissão", a outra diz "lucro" com "a partir de" e "no mínimo", e nenhuma explica quando passa de 20%. | "Lucro" sugere margem sobre um preço que a pessoa define. Comissão é outra coisa. Promessa ambígua sobre dinheiro vira reclamação depois. | Escolher um termo ("comissão de 20%") e explicar a regra de aumento, se ela existe ("pode subir conforme suas vendas"). |
| 8 | alto | Formulário da home `Cadastro.tsx:12-26` | Abre o WhatsApp e mostra "Abrimos o WhatsApp…" sem esperar o servidor. Se o WhatsApp vier sem DDD ou inválido, o erro é engolido (`.catch(() => {})` e `ok:false` ignorado) e o cadastro não entra no painel. | Lead perdido em silêncio: a pessoa acha que se cadastrou e ninguém da equipe vê. | Reusar o `FormCadastro` do /revenda (ou redirecionar para ele) e validar o telefone antes de abrir o WhatsApp. |
| 9 | médio | `FormCadastro.tsx:28` | O WhatsApp abre antes da validação. Se o servidor recusar ("Confira nome, WhatsApp com DDD e cidade."), a pessoa já está em outra aba ou app e não vê o erro. | No celular, o app troca e o aviso fica pra trás. Fica um cadastro pela metade. | Validar no cliente (DDD + 8 a 9 dígitos, máscara no campo) antes de abrir o WhatsApp. |
| 10 | médio | Mensagem de sucesso `FormCadastro.tsx:68` e `Cadastro.tsx:88` | "Cadastro recebido! Abrimos o WhatsApp pra você mandar a mensagem." Não diz em quanto tempo alguém responde nem o próximo passo. Também não fica claro se é preciso apertar enviar no WhatsApp. | Sem expectativa, a pessoa esfria ou acha que foi ignorada. É a hora de maior intenção. | "Pronto! Agora é só apertar enviar no WhatsApp. A gente te responde em até 1 dia útil com o catálogo do mês." |
| 11 | médio | Formulário da home sem e-mail (`Cadastro.tsx`) | Quem se cadastra pela home não deixa e-mail, mas o acesso ao painel é enviado por convite por e-mail na aprovação (`src/app/painel/cadastros/Acoes.tsx:104`). | Há atrito extra depois da aprovação: a equipe precisa pedir o e-mail. | Unificar com o formulário do /revenda, que já tem o e-mail opcional e explicado. |
| 12 | médio | Rótulos dos CTAs (home e /revenda) | São seis textos diferentes para a mesma ação: "Quero revender", "Quero ser revendedor(a)", "Quero receber o catálogo", "Quero receber primeiro", "Ver catálogo de dezembro", "ou chama direto". | Consistência reduz dúvida. O botão final ("receber o catálogo") muda a promessa do botão inicial ("revender"). | Padronizar em "Quero revender" nos atalhos e "Quero receber o catálogo do mês" no envio do formulário, com a explicação no subtítulo. |
| 13 | médio | /revenda, ordem dos blocos | O FAQ vem antes do formulário, o que é bom, mas não há prova social entre "Quanto ganha" e o cadastro. | Depois do número, o cérebro pergunta "funciona pra gente como eu?". Hoje nada responde isso. | Inserir 2 ou 3 depoimentos curtos com foto, cidade e quanto a pessoa ganhou, antes do FAQ. |
| 14 | baixo | Capturas de `/revenda` (desktop) e `Revelar.tsx` (`ContaAte`) | Na captura de desktop o número grande aparece "0%", porque a animação de contagem começa do zero. | É raro, mas em print compartilhado ou com rolagem rápida, "0% de lucro" é a pior mensagem possível. | Começar a contagem de um valor perto do final (ex.: de 10) ou não animar esse número. |
| 15 | baixo | Rodapé do /revenda (`page.tsx:228`); home sem link | "Área do revendedor" fica só no rodapé do /revenda; a home não tem link para entrar. | O revendedor ativo que cai na home não acha o painel. Isso não afeta a conversão, mas confunde. | Pôr "Entrar" discreto no header das duas páginas. |

## Reescritas sugeridas
1. **Onde:** Hero da home, `src/components/Hero.tsx:13-14` · Antes: "Revenda presentes com arte única, catálogo novo todo mês e [X%] de comissão." → Depois: "Revenda presentes com arte única, sem estoque e sem sair do WhatsApp. Catálogo novo todo mês e 20% de comissão em cada pedido." · **Por quê:** tira o placeholder e responde de cara as duas maiores objeções (estoque e canal).
2. **Onde:** Lead do hero do /revenda, `src/app/revenda/page.tsx:85-88` · Antes: "…com arte criativa que não se acha em qualquer lugar. Você mostra, vende e lucra." → Depois: "…com arte que não se acha em qualquer lugar. Você manda no WhatsApp, a gente produz e você fica com 20% de cada pedido." · **Por quê:** troca o genérico "lucra" pelo mecanismo concreto e pelo número.
3. **Onde:** Nota do bloco de ganhos, `page.tsx:145` · Antes: "[Como e quando o revendedor recebe — ex.: repasse por Pix toda semana]" → Depois: "Sua comissão conta quando o pedido é entregue e cai uma vez por mês, por Pix." · **Por quê:** responde "quando recebo" com a regra real do negócio.
4. **Onde:** FAQ "Preciso pagar pra começar?", `page.tsx:50` · Antes: "[Não, o cadastro é gratuito / explicar a taxa, se houver]" → Depois (se for gratuito): "Não. O cadastro é grátis e você não compra nada antes de vender: o cliente paga, a gente produz." · **Por quê:** é a objeção número um de quem tem medo de golpe; a resposta precisa ser curta e categórica.
5. **Onde:** Botão do formulário, `FormCadastro.tsx:64` e `Cadastro.tsx:84` · Antes: "Quero receber o catálogo" → Depois: "Quero receber o catálogo do mês" · **Por quê:** ancora o benefício imediato e o mantém igual nas duas páginas.
6. **Onde:** Sucesso do formulário, `FormCadastro.tsx:68` · Antes: "Cadastro recebido! Abrimos o WhatsApp pra você mandar a mensagem. Se não abriu, chama direto abaixo." → Depois: "Pronto, cadastro recebido! Falta só apertar enviar no WhatsApp. A gente te responde em até 1 dia útil com o catálogo do mês." · **Por quê:** diz a ação pendente e cria expectativa de resposta.
7. **Onde:** Botões dos catálogos na home, `Catalogos.tsx:36,56` · Antes: "Ver catálogo de dezembro" / "Ver catálogo empresas" → Depois: "Receber o catálogo de dezembro" / "Receber o catálogo empresas" · **Por quê:** o botão leva ao formulário e o texto precisa prometer o que entrega (até existir uma prévia real).
8. **Onde:** Destaque de ganho no /revenda, `page.tsx:93` e `page.tsx:137` · Antes: "a partir de 20% de lucro por pedido" / "de lucro por pedido, no mínimo." → Depois: "20% de comissão em cada pedido" / "de comissão em cada pedido entregue." · **Por quê:** um termo só nas duas páginas; "lucro" e "no mínimo" prometem algo que a página não explica.

## O que falta
1. **Respostas reais às objeções de dinheiro:** se tem custo, pedido mínimo, prazo de produção, forma de entrega e quando a comissão é paga.
2. **Prova social:** 2 ou 3 depoimentos de revendedoras com foto, cidade e ganho; prints de conversas ou números ("X revendedoras em Y cidades").
3. **Quem está por trás:** foto do estúdio ou da artista, CNPJ, cidade, desde quando existe. Isso responde "é golpe?".
4. **Preço de venda e ticket médio:** sem saber quanto custa uma caneca para o cliente, "20%" não vira reais na cabeça de ninguém.
5. **Prévia do catálogo:** 3 ou 4 páginas do catálogo do mês pra ver antes de se cadastrar (hoje o "Ver catálogo" é um formulário).
6. **Simulador simples de ganho:** "Se vender 10 canecas no mês, você ganha R$ X".
7. **Porta para cliente final e empresa:** a home fala de "kits para empresas" e "catálogo empresas", mas não tem CTA de orçamento.
8. **Expectativa pós-cadastro:** prazo de resposta e próximos passos (catálogo, aprovação, acesso ao painel).

## Na minha voz
Preencham todos os colchetes e ponham depoimentos reais antes de investir um real em tráfego, e transformem o /revenda na única porta de recrutamento, deixando a home para quem quer comprar.

## Perguntas que ficaram sem resposta
- Preciso pagar alguma coisa ou comprar um kit para começar?
- Tem pedido mínimo por mês ou por pedido?
- Quanto custa cada produto para o cliente final? Quanto eu ganho, em reais, numa caneca?
- Quando e como recebo minha comissão? O "a partir de 20%" sobe quando?
- Em quantos dias o pedido fica pronto, e como chega: entrega, retirada ou correio? Atende fora de São Paulo?
- Quem é a !Creative: onde fica, há quanto tempo existe, quem já revende?
- Depois que eu me cadastro, em quanto tempo alguém me chama?
- Posso vender para empresas com as mesmas condições? Existe preço especial por quantidade?
