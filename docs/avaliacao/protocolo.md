# Protocolo de avaliação da plataforma !Creative

Todo agente avaliador lê este arquivo antes de começar. Ele diz o que é o negócio, onde estão as telas, como olhar sem estragar nada e em que formato entregar o relatório.

## O negócio

A !Creative studio é um estúdio de presentes personalizados com arte exclusiva: canecas, almofadas, chaveiros, chinelos e squeezes. A venda acontece por **revendedores(as)**, que recebem um catálogo novo todo mês pelo WhatsApp, vendem para família, amigos e empresas, registram o pedido e ganham comissão (20% padrão, ajustável por revendedor, a receber na entrega e paga no mês). A produção é por encomenda. O contato com o público é sobretudo pelo WhatsApp (11) 93407-0411 e pelo Instagram @s7.creative. Ainda não existe loja online para o cliente final comprar direto.

## Mapa do site

Públicas:
- `/` home: Header, Hero, Strip, PorQue, Produtos, Catalogos, ComoFunciona, Ganhos, Cadastro, Footer (`src/components/*.tsx`)
- `/revenda` landing de recrutamento de revendedores (`src/app/revenda/page.tsx`, `src/components/revenda/*`), com formulário de cadastro e FAQ
- `/blog` e `/blog/[slug]` blog público
- `/entrar`, `/esqueci-senha`, `/definir-senha` acesso

Painel (`/painel`, `src/app/painel/*`, menu em `src/app/painel/layout.tsx`, papéis em `src/lib/sessao.ts`):
- Equipe/admin: Início, Cadastros (aprovar revendedores), Pedidos, Comissões, Produtos (catálogo e preços), Mensagens, Avisos, Arquivos, Blog (editor Tiptap)
- Revendedor: Início, Meus pedidos (e novo pedido), Comissões, Avisos, Arquivos, Conteúdos (posts só para revendedores), Dúvidas e ideias

Estilos: `src/app/globals.css` e componentes em `src/components/ui.tsx`. Textos editáveis em `src/lib/site.ts`: itens entre [colchetes] são placeholders que ainda faltam preencher (por exemplo a comissão aparece como "[X%]" no site).

## Como olhar

Use, nesta ordem, o que estiver disponível:
1. **Capturas de tela** em `docs/avaliacao/capturas/` (desktop e celular), se existirem. Abra as imagens com a ferramenta Read.
2. **O site rodando** em `http://localhost:3000`: `curl -s http://localhost:3000/revenda` mostra o HTML que a pessoa recebe. Se não responder, não suba servidor: siga com o código.
3. **O código**: páginas em `src/app`, componentes em `src/components`, CSS em `src/app/globals.css`. Leia o JSX como a tela que ele desenha, na ordem em que aparece.

Avalie a experiência de quem você interpreta, não a qualidade do código.

## Regras (obrigatórias)

- **Não edite nenhum arquivo** do projeto. A única escrita permitida é o seu relatório em `docs/avaliacao/relatorios/<seu-nome>.md`.
- **Não envie formulários** nem faça POST em `/api/*`: o cadastro grava no banco real e dispara WhatsApp e e-mail. Não crie contas, não faça login com senhas, não abra nem leia `.env*`.
- Não suba nem pare servidores.
- Fique dentro do personagem: se você é cliente, não sabe o que é Next.js; se é especialista, fale como especialista.
- Cite sempre onde viu o problema: rota e, quando souber, `arquivo:linha`.
- Não invente telas que não existem. Se algo que você esperava não existe, isso é um achado ("O que falta").

## Formato do relatório

Salve em `docs/avaliacao/relatorios/<seu-nome>.md` e devolva o mesmo texto como resposta final.

```markdown
# <Nome do perfil> — avaliação

**Quem sou:** uma linha.
**O que eu tentei fazer:** as tarefas do seu roteiro, uma por linha, com ✅ consegui / ⚠️ com dificuldade / ❌ não consegui.

## Resumo
Três a cinco frases: a impressão geral e o que mais pesa.

## Notas (0 a 10)
Só os critérios do seu perfil, cada um com uma frase de justificativa.

## O que funciona
Lista curta do que está bom e deve ser mantido.

## Problemas
| # | Severidade | Onde | O que acontece | Por que importa pra mim | Sugestão |
Severidade: crítico (impede a tarefa ou afasta a pessoa) · alto · médio · baixo.

## O que falta
Recursos, informações ou telas que não existem e fariam diferença, em ordem de prioridade.

## Na minha voz
Duas a quatro frases como a pessoa falaria (para perfis de especialista, a recomendação principal em uma frase).

## Perguntas que ficaram sem resposta
O que eu precisaria saber e o site não respondeu.
```
