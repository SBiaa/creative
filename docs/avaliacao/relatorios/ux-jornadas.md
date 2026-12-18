# Marina Couto, UX researcher (jornadas e heurísticas): avaliação

**Quem sou:** UX researcher com 12 anos em venda direta e marketplaces. Olho a jornada inteira, de ponta a ponta, e desconfio de telas que funcionam sozinhas mas não se ligam umas às outras.
**O que eu tentei fazer:**
- Jornada 1: visitante descobre a !Creative, entende a proposta e se cadastra como revendedor(a). ⚠️ Com dificuldade: há duas portas de entrada que se contradizem (home e /revenda) e muitos placeholders.
- Jornada 2: cadastro aprovado, link recebido, senha criada, primeiro acesso ao painel. ⚠️ Com dificuldade: o fluxo técnico fecha, mas o primeiro acesso não diz o que fazer.
- Jornada 3: revendedor(a) registra pedido, acompanha status, vê a comissão e sabe quando recebe. ⚠️ Com dificuldade: o pedido e o status estão bons, mas "quando recebo" e "quem recebe o dinheiro do cliente" ficam sem resposta.
- Jornada 4: equipe aprova cadastro, cadastra produto, muda status de pedido e paga comissão. ✅ Consegui, com atritos de feedback e sem desfazer.
- Heurísticas de Nielsen tela por tela, arquitetura de informação e estados (vazio, carregando, erro, sucesso, confirmação). ✅ Consegui.

## Resumo
O painel é a parte mais madura do produto. A linha do tempo do pedido, os contadores no menu, os e-mails de mudança de status e o texto "a caminho / a receber / já recebido" das comissões mostram cuidado real com a visibilidade do estado do sistema. O maior problema está antes do painel. O site público tem duas landings que competem entre si: a home mostra "[X%]", "[REGRAS DA COMISSÃO]" e botões "Ver catálogo" que só levam ao formulário, e a /revenda mostra "20%" com um FAQ cheio de "[Definir]". O(a) revendedor(a) entra no painel sem nenhum roteiro de primeiro passo. E as duas perguntas que mais pesam na venda direta (quem recebe o dinheiro do cliente e em que dia a comissão cai) não têm resposta em lugar nenhum. A equipe consegue operar tudo, mas várias ações irreversíveis não têm confirmação nem como desfazer.

## Notas (0 a 10)
- **Clareza da proposta: 5.** A frase "presente exclusivo, só você" é forte e a vitrine da /revenda é ótima, mas na home a comissão aparece como "[X%]" e o FAQ tem cinco respostas em aberto.
- **Arquitetura de informação: 6.** O menu muda por papel, o que é bom. Mas o catálogo do mês fica escondido em "Arquivos", a mesma área tem nomes diferentes ("Dúvidas e ideias" no menu e "← Mensagens" no voltar) e o site público não tem nenhum caminho para "Entrar" a partir da home.
- **Fluxo de cadastro: 5.** O formulário é curto e já abre o WhatsApp, o que ajuda. Só que o formulário da home não pede e-mail, não trata erro e não diz o que acontece depois nem em quanto tempo.
- **Onboarding no painel: 4.** No primeiro acesso aparecem três cartões zerados e um "+ Novo pedido". Não há boas-vindas, checklist nem caminho para o catálogo.
- **Fluxo de pedido: 7.** Bom formulário (subtotal, total e comissão ao vivo), boa confirmação e boa linha do tempo. Faltam: editar o pedido, saber quem entrega e quem cobra o cliente.
- **Feedback e estados: 7.** Os estados de vazio, carregando e erro existem em quase tudo e com bom texto. Algumas ações da equipe não confirmam nem mostram sucesso.
- **Consistência: 5.** São duas landings com marcas, números e linguagens diferentes. Os nomes dos itens de menu não batem com os títulos e os links de voltar.

## O que funciona
- Linha do tempo do pedido (Recebido, Em produção, Pronto, Entregue) com `aria-current="step"` e a frase de situação da comissão: "a caminho (entra quando o pedido for entregue)" (`src/app/painel/pedidos/[id]/page.tsx:79-80, 103-111`). Isso é Nielsen 1 bem feito.
- E-mail automático ao revendedor quando o status muda (`src/lib/avisos-email.ts:88-113`). Fecha o ciclo sem a pessoa precisar entrar no painel.
- O novo pedido calcula subtotal, total e "Sua comissão (20%)" enquanto a pessoa monta (`src/app/painel/pedidos/novo/NovoPedido.tsx:127-134`). O preço vem do servidor e o erro não apaga o formulário.
- Comissões do(a) revendedor(a) em três baldes claros (a caminho, a receber, já recebido) mais a tabela "A receber" com link para cada pedido (`src/app/painel/comissoes/page.tsx:102-145`).
- Contadores no menu (avisos novos, respostas novas) e o selo "resposta nova" nas conversas (`src/app/painel/layout.tsx:54-57`, `src/app/painel/mensagens/page.tsx:109`).
- Recuperação de senha bem resolvida: mesma resposta com ou sem conta, aviso de spam e saída pelo WhatsApp (`src/app/esqueci-senha/FormEsqueci.tsx:27-46`). O link quebrado de definir senha também oferece saída (`src/app/definir-senha/FormSenha.tsx:15-25`).
- A aprovação na equipe entrega o link pronto com "Enviar pelo WhatsApp" e "Copiar link", e o convite também sai por e-mail (`src/app/painel/cadastros/Acoes.tsx:95-127`).
- Os estados vazios têm voz e convite à ação: "Nenhum pedido aqui ainda. Que tal registrar o primeiro?" (`src/app/painel/pedidos/page.tsx:89`).
- A vitrine de produtos da /revenda, com fotos reais por modelo, é o momento mais convincente do site.

## Mapa das jornadas

### Jornada 1: visitante, proposta, cadastro
1. 😐 Chega pela home (`/`). O título é forte, mas a primeira promessa concreta é "**[X%]** de comissão" (`src/components/Hero.tsx:14`). Nielsen 8 e credibilidade.
2. 😣 Clica em "Ver catálogos" e depois em "Ver catálogo de dezembro". Os dois levam ao formulário `#cadastro`, não a um catálogo (`src/components/Catalogos.tsx:35, 55, 80`). Promessa quebrada, Nielsen 2 e 4.
3. 😐 "Saiu do estúdio" mostra cinco caixas "Foto: caneca" vazias (`src/components/Produtos.tsx`). Não dá para ver o produto.
4. 😣 "Quanto você ganha" mostra "[X%]", "[REGRAS DA COMISSÃO]" e "Ex.: vendeu [R$ 500] no mês, recebe [R$ X]" (`src/components/Ganhos.tsx:14-25`). É exatamente a informação que decide o cadastro.
5. 😐 Formulário da home: nome, WhatsApp e cidade. Não pede e-mail, que depois é obrigatório para criar o acesso. A mensagem de sucesso aparece antes de salvar e o erro é engolido (`src/components/Cadastro.tsx:21-25`).
6. 😀 Quem cai na `/revenda` tem a experiência boa: 20%, fotos reais, "Como funciona" e o formulário com e-mail.
7. 😐 FAQ da /revenda com "[Definir]", "[X dias úteis…]" e "[Entrega / retirada / envio…]" (`src/app/revenda/page.tsx:49-56`), e a nota de repasse também em placeholder (`:144-146`).
8. 😐 Depois de enviar: "Cadastro recebido! Abrimos o WhatsApp…" (`src/components/revenda/FormCadastro.tsx:66-69`). Não diz que existe uma aprovação, quanto tempo leva nem que vai chegar um link de acesso.

### Jornada 2: aprovação, link, senha, primeiro acesso
1. 😀 Recebe o e-mail "Seu acesso ao painel…" com o botão "Criar minha senha", válido por 7 dias (`src/app/painel/cadastros/actions.ts:15-29`), e/ou o link pelo WhatsApp.
2. 😀 `/definir-senha`: duas senhas, mínimo de 8, erros claros (`src/app/definir-senha/FormSenha.tsx`).
3. 😐 Se o link venceu, a mensagem manda ir em "Esqueci minha senha", mas não há link clicável para lá (`FormSenha.tsx:55`). Nielsen 9.
4. 😐 "Senha criada!" leva a `/entrar` e a pessoa precisa digitar o e-mail e a senha de novo. Não entra direto.
5. 😐 `/entrar` não tem "Ainda não é revendedor(a)? Cadastre-se" e não lembra qual e-mail usar (`src/app/entrar/FormEntrar.tsx`).
6. 😣 Primeiro acesso: "Oi, Fulana! Que bom ter você revendendo com a gente." seguido de três cartões com "0", "R$ 0,00" e "0 arquivos". Sem avisos, o bloco some (`src/app/painel/page.tsx:120-121`). Não há passo a passo ("1. Baixe o catálogo, 2. Divulgue, 3. Registre o primeiro pedido"). Nielsen 6 e 10.
7. 😐 O catálogo do mês, que o site prometeu, está em "Arquivos", sem destaque no início. Se ainda não houver produtos, o "+ Novo pedido" leva a "O catálogo ainda está sendo montado. Volte em breve!" (`src/app/painel/pedidos/novo/page.tsx:39-41`). É um beco sem saída, com o botão laranja à vista.
8. 😐 Num link profundo (por exemplo, o e-mail "Ver o pedido") sem sessão, o login devolve sempre para `/painel` e não para o pedido (`src/proxy.ts:8`, `FormEntrar.tsx:31`).

### Jornada 3: pedido, status, comissão, recebimento
1. 😀 "+ Novo pedido" está visível no início e em Meus pedidos.
2. 😀 Monta o pedido: cliente, itens com preço, "Arte e personalização" e o total com a comissão ao vivo.
3. 😐 Não fica claro se o "Total do pedido" é o preço que o cliente paga, nem quem recebe esse dinheiro. O FAQ diz "Por Pix ou em dinheiro" sem dizer para quem (`src/app/revenda/page.tsx:52`).
4. 😀 Enviou: "Pedido enviado! A equipe vai confirmar com você pelo WhatsApp." e a linha do tempo.
5. 😐 Errou um item? Não dá para editar. Só cancelar enquanto está "Recebido", e o cancelar pede confirmação (`src/app/painel/pedidos/[id]/page.tsx:113-122`). Nielsen 3.
6. 😀 Acompanha o status pela linha do tempo e pelo e-mail.
7. 😐 Não há prazo previsto, data de entrega nem quem entrega ao cliente final.
8. 😀 Comissões: "a caminho / a receber / já recebido".
9. 😣 "Quando recebo?": "a equipe paga uma vez por mês" (`src/app/painel/comissoes/page.tsx:98-99`). Que dia? Por qual meio? Em qual chave Pix? O(a) revendedor(a) não tem onde cadastrar a chave Pix nem os dados de recebimento.

### Jornada 4: equipe
1. 😀 O início mostra o que precisa de atenção, com cartões que levam ao filtro certo (`src/app/painel/page.tsx:98-104`).
2. 😀 Cadastros: filtros por situação, "Chamar no WhatsApp", "Marcar como em conversa".
3. 😐 "Aprovar e criar acesso" exige e-mail. Quem veio pela home nunca deu e-mail, então a equipe precisa pedir antes (`Acoes.tsx:70-81`).
4. 😐 "Recusar" age na hora, sem confirmação (`Acoes.tsx:50-54`). Há "Reabrir", mas a pessoa recusada não recebe nenhum retorno.
5. 😀 Produtos: linha editável com "Salvar" e depois "Salvo". O produto novo, ao ser adicionado, só limpa o formulário, sem mensagem de sucesso (`src/app/painel/produtos/LinhaProduto.tsx:19-23`). Não tem foto, descrição nem como excluir.
6. 😐 Muda o status com um botão por etapa. "Marcar como entregue", que libera a comissão, não pede confirmação e não tem "voltar etapa" (`src/app/painel/pedidos/[id]/MudarStatus.tsx`, `src/lib/pedidos.ts:13-17`). Nielsen 3 e 5.
7. 😐 Pagar comissão: um `window.prompt` com valor e observação, sem desfazer e sem estorno (`src/app/painel/comissoes/Controles.tsx:45-50`). Funciona, mas é frágil para uma ação financeira.
8. 😐 Mudar a % do(a) revendedor(a): aparece "Salvar", e depois de salvar não há "Salvo" (`Controles.tsx:27-32`).

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
|---|---|---|---|---|---|
| 1 | crítico | `/` `src/components/Hero.tsx:14`, `Ganhos.tsx:14-25`, `ComoFunciona.tsx:39`; `src/lib/site.ts:5-8` | A home mostra "[X%]", "[REGRAS DA COMISSÃO]", "[R$ 500]" e "[R$ X]" ao visitante, enquanto a /revenda diz 20%. | O número da comissão é o principal motivo de cadastro. Placeholder ali passa a impressão de site inacabado ou de algo escondido (Nielsen 4 e 8). | Preencher `site.ts` com 20% e um exemplo real, usando uma única fonte de verdade para home e /revenda. |
| 2 | crítico | `/revenda` `src/app/revenda/page.tsx:49-56, 144-146` | Cinco respostas do FAQ e a regra de repasse estão em placeholder ("[Definir]", "[X dias úteis…]"). | As dúvidas que fazem a pessoa desistir (taxa, pedido mínimo, prazo, entrega, quando recebe) ficam sem resposta no momento da decisão. | Responder tudo antes de divulgar. Se algo ainda não estiver decidido, tirar a pergunta em vez de mostrar o colchete. |
| 3 | alto | `/` `src/components/Catalogos.tsx:35, 55, 80` | "Ver catálogo de dezembro" e "Ver catálogo empresas" levam ao formulário, não ao catálogo. As capas são caixas "Capa do catálogo". | Botão que promete uma coisa e entrega outra quebra a confiança (Nielsen 2 e 4). | Mostrar algumas páginas do catálogo (PDF ou galeria) ou mudar o texto para "Receber o catálogo de dezembro". |
| 4 | alto | `/` vs `/revenda` (`src/app/page.tsx`, `src/app/revenda/page.tsx`) | Duas landings de recrutamento com visual, números e formulários diferentes. A home não tem link para /revenda e a /revenda não tem link para o blog. | Duplicar a porta de entrada divide a mensagem e a manutenção. Quem chega pela home vê a versão pior. | Decidir o papel da home (marca/cliente final) e mandar todo "Quero revender" para a /revenda. |
| 5 | alto | `/` `src/components/Cadastro.tsx:21-25, 52-85` | O formulário da home não pede e-mail, mostra sucesso antes de salvar e ignora o erro do servidor. Não tem o campo-armadilha anti-robô da /revenda. | O e-mail é obrigatório para criar o acesso, então a equipe precisa pedir de novo pelo WhatsApp. Um erro de validação (WhatsApp sem DDD) é perdido sem aviso (Nielsen 9). | Reusar `FormCadastro` da /revenda na home. |
| 6 | alto | `/painel` (revendedor) `src/app/painel/page.tsx:43-73` | O primeiro acesso mostra só os cartões zerados. Não há boas-vindas guiadas nem próximos passos. | É o momento em que se decide se a pessoa vira revendedora ativa. Ela não sabe por onde começar (Nielsen 6 e 10). | Estado de primeiro acesso com checklist (baixar catálogo, divulgar, registrar primeiro pedido, cadastrar chave Pix) que some depois do primeiro pedido. |
| 7 | alto | `/painel/comissoes` `src/app/painel/comissoes/page.tsx:97-100`; não existe tela de perfil | "A equipe paga uma vez por mês", sem dia nem meio. Não há lugar para o(a) revendedor(a) informar a chave Pix ou os dados de recebimento. | "Quando eu recebo?" é a pergunta número um em venda direta. Sem resposta, vira mensagem no WhatsApp todo mês. | Dizer o dia ("até o dia 10 do mês seguinte, por Pix") e criar "Minha conta" com chave Pix, WhatsApp e troca de senha. |
| 8 | alto | `/painel/pedidos/novo` e FAQ | Não está explicado o fluxo do dinheiro: o cliente paga a quem? O "Total do pedido" é o preço de venda? O(a) revendedor(a) repassa para a !Creative? | É o modelo mental central do negócio. Sem isso a pessoa não sabe quanto cobrar nem o que fazer com o Pix do cliente. | Um bloco "Como funciona o pagamento" no novo pedido e no FAQ, com um exemplo numérico. |
| 9 | médio | `/painel/pedidos/[id]` `MudarStatus.tsx`, `src/lib/pedidos.ts:13-17` | "Marcar como entregue" (que libera a comissão e dispara e-mail) não confirma e não tem "voltar etapa". O único jeito de desfazer é cancelar e reabrir, o que manda dois e-mails. | Um clique errado gera comissão a pagar e e-mail errado ao revendedor (Nielsen 3 e 5). | Confirmar a etapa "entregue" e oferecer "voltar para a etapa anterior" enquanto a comissão não foi paga. |
| 10 | médio | `/painel/comissoes` `Controles.tsx:37-55` | O pagamento é registrado via `window.prompt`, sem estorno e sem detalhar quais pedidos entram. | É uma ação financeira irreversível dentro de um diálogo nativo e pouco informativo. | Modal próprio listando os pedidos que serão quitados, com data e meio, mais a opção de estornar o último pagamento. |
| 11 | médio | `/painel/cadastros` `Acoes.tsx:50-54` | "Recusar" age sem confirmação e a pessoa recusada não recebe nenhum retorno. | Um clique ao lado de "Aprovar" muda o status. O candidato fica no vácuo. | Confirmar e sugerir uma mensagem de retorno pelo WhatsApp. |
| 12 | médio | Menu do revendedor `src/app/painel/layout.tsx:50-58`; `src/app/painel/arquivos/page.tsx` | O catálogo do mês, o item mais importante para vender, fica dentro de "Arquivos". | A AI deveria refletir as tarefas: "Catálogo" é o que a pessoa procura, "Arquivos" é jargão. | Renomear para "Catálogo e artes" ou pôr o catálogo vigente em destaque no Início, com botão de baixar e de compartilhar no WhatsApp. |
| 13 | médio | `src/app/painel/mensagens/nova/page.tsx:13`, `[id]/page.tsx:62` | O menu diz "Dúvidas e ideias", mas o voltar e o título da conversa dizem "Mensagens". "Conteúdos" no menu abre a rota `/painel/blog` e o post tem "← Conteúdos". | Nomes diferentes para o mesmo lugar fazem a pessoa duvidar se está no lugar certo (Nielsen 4). | Usar sempre o rótulo do menu do papel atual nos títulos e nos links de voltar. |
| 14 | médio | `/` `src/components/Header.tsx`, `Footer.tsx` | A home não tem link para "Entrar" ou "Área do revendedor". Só o rodapé da /revenda tem (`src/app/revenda/page.tsx:228`). | O(a) revendedor(a) ativo(a) que digita o site não acha a porta do painel. | "Entrar" discreto no cabeçalho e no rodapé de todas as páginas públicas. |
| 15 | médio | `/painel/pedidos/novo` `src/app/painel/pedidos/novo/page.tsx:39-41` | Sem produtos ativos, o "+ Novo pedido" leva a "Volte em breve!", sem saída. | É um beco sem saída com o botão principal da tela inicial. | Esconder o botão ou oferecer "registrar pelo WhatsApp" enquanto o catálogo não existe. |
| 16 | médio | Pedido do revendedor `src/app/painel/pedidos/[id]/page.tsx:113-122` | Não dá para editar o pedido (item, quantidade, observação) depois de enviado. A única opção é cancelar. | Erro de digitação é comum no celular. Cancelar e refazer gera ruído para a equipe (Nielsen 3 e 5). | Permitir editar enquanto está "Recebido", ou um "pedir alteração" que abre conversa vinculada ao pedido. |
| 17 | médio | Após enviar o cadastro, `FormCadastro.tsx:66-69` | A confirmação não explica as próximas etapas (conversa, aprovação, link por e-mail, prazo). | Sem expectativa definida, a pessoa não sabe se deu certo nem o que esperar (Nielsen 1). | "Recebemos! Em até X horas a gente te chama no WhatsApp. Quando aprovar, você recebe um link no e-mail para entrar no painel." |
| 18 | baixo | `/definir-senha` `FormSenha.tsx:27-37, 55` | Depois de criar a senha, é preciso logar de novo. A mensagem de link vencido cita "Esqueci minha senha" sem linkar. | Atrito no exato primeiro contato com o painel. | Entrar automaticamente após definir a senha e linkar `/esqueci-senha` no erro. |
| 19 | baixo | `src/proxy.ts:8`, `FormEntrar.tsx:31` | O login sempre volta para `/painel` e perde o destino (por exemplo, o pedido vindo do e-mail). | Quebra os links dos e-mails de status e de resposta quando a sessão expirou. | Guardar `?volta=` no redirecionamento e usá-lo após o login. |
| 20 | baixo | `/painel/produtos` `LinhaProduto.tsx`; `/painel/comissoes` `Controles.tsx:27-32` | Adicionar produto e salvar a % não mostram mensagem de sucesso. | Sem feedback, a equipe clica de novo ou duvida (Nielsen 1). | Toast ou "Salvo" após a ação, como já existe na edição do produto. |
| 21 | baixo | `/entrar` `src/app/entrar/page.tsx` | Não há "Ainda não é revendedor(a)? Quero me cadastrar". | Quem cai no login por engano fica sem saída para o cadastro. | Link para `/revenda#cadastro`. |
| 22 | baixo | `/revenda` `src/components/revenda/Revelar.tsx:51-76` | O "20%" anima a partir de 0 ao entrar na tela. Na captura de página inteira ficou "0%". | Quem rola rápido ou tira print vê "0% de lucro". | Começar a animação de um valor alto (ou pular a animação) e nunca exibir 0. |
| 23 | baixo | `/blog` (`src/app/blog/page.tsx:36`) | O blog público está vazio e mesmo assim está no menu principal. | Um item de menu vazio reduz a credibilidade. | Tirar do menu até ter 2 ou 3 posts. |

## O que falta
1. **Respostas reais** para comissão, prazos, entrega, pedido mínimo, taxa e repasse (home, /revenda e painel).
2. **Explicação do fluxo do dinheiro**: quem cobra o cliente, quanto cobrar, como repassar e quando a comissão cai.
3. **"Minha conta" do(a) revendedor(a)**: chave Pix, WhatsApp, e-mail e troca de senha.
4. **Onboarding no primeiro acesso**: checklist e catálogo vigente em destaque no Início.
5. **Catálogo visível no site público** (pelo menos uma prévia) em vez de botões que só abrem o formulário.
6. **Desfazer e confirmar** nas ações da equipe: voltar etapa do pedido, estornar pagamento, confirmar "entregue" e "recusar".
7. **Editar pedido** enquanto ele está "Recebido", ou pedir alteração vinculada ao pedido.
8. **Prazo previsto** no pedido (data estimada de pronto/entrega) e quem entrega ao cliente final.
9. **Tela de revendedores para a equipe** (ativos, última venda, desativar acesso). Hoje isso está espalhado entre Cadastros e Comissões.
10. **Retorno a quem foi recusado** e prazo de resposta após o cadastro.
11. **Notificação de avisos novos** por e-mail ou WhatsApp. Hoje o aviso só é visto por quem entra no painel.

## Na minha voz
Antes de mexer em qualquer tela do painel, fechem as respostas de negócio (quanto ganho, quem recebe o dinheiro do cliente, em que dia cai a comissão) e mostrem tudo isso numa única landing e num primeiro acesso guiado. A jornada quebra justamente onde a pessoa decide se vale a pena.

## Perguntas que ficaram sem resposta
- O "Total do pedido" no painel é o preço que o cliente final paga? A comissão sai de dentro dele ou é um desconto no repasse?
- O cliente paga à revendedora ou direto à !Creative? Como a revendedora repassa?
- Em que dia do mês a comissão é paga, por qual meio, e onde a revendedora informa a chave Pix?
- Quantos dias de produção, e quem entrega: a !Creative, a revendedora, os Correios?
- Existe pedido mínimo ou taxa de entrada?
- Quanto tempo a equipe leva para responder um cadastro novo, e o que acontece com quem é recusado?
- A home é para o cliente final ou para recrutar revendedores? Hoje ela tenta as duas coisas e a /revenda faz a segunda melhor.
- Como a equipe desativa uma revendedora que saiu? Não encontrei essa tela.
