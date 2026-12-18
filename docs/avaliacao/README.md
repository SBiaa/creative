# Avaliação da plataforma por perfis

15 agentes avaliadores ficam em `.claude/agents/`. Todos seguem `protocolo.md` (regras, mapa do site e formato do relatório) e salvam o resultado em `relatorios/<nome>.md`.

## O elenco

| Grupo | Agente | Quem é | Foco |
|---|---|---|---|
| UX | `ux-jornadas` | Marina, UX researcher | Heurísticas de Nielsen e jornadas ponta a ponta |
| UX | `ux-conversao` | Rafael, CRO e UX writing | Funil da home e da /revenda, textos, formulário |
| UX | `ux-acessibilidade` | Lúcia, acessibilidade | WCAG 2.2 AA, contraste, teclado, inclusão |
| UI | `ui-direcao-de-arte` | Teo, diretor de arte | Marca, tipografia, cor, fotografia |
| UI | `ui-design-system` | Bruna, design systems | Tokens, componentes, estados, consistência |
| UI | `ui-mobile-interacao` | Diego, mobile e motion | Celular de 360 px, toque, animações, peso |
| Revenda | `revendedora-iniciante` | Cláudia, 34, renda extra | Entender, confiar, cadastrar, usar o painel |
| Revenda | `revendedor-experiente` | Anderson, 47, 15 anos de catálogo | Regras, pedidos em volume, comissão auditável |
| Revenda | `revendedora-influencer` | Bia, 23, vende no Instagram | Material de divulgação, links, conteúdos |
| Cliente | `cliente-presente` | Juliana, 29, quer um presente | Dá pra comprar? preço, prazo, caminho |
| Cliente | `cliente-desconfiado` | Roberto, 61, já caiu em golpe | Confiança, transparência, privacidade, legibilidade |
| Empresa | `empresa-rh` | Patrícia, RH de 220 pessoas | Brindes e kits em volume, nota, orçamento |
| Empresa | `loja-parceira` | Fernanda, papelaria com CNPJ | Atacado, margem, canal lojista |
| Empresa | `organizadora-eventos` | Renata, cerimonialista | Lembrancinhas em lote com data fixa |
| Interno | `equipe-operacao` | Camila, atendimento e produção | Painel de admin no dia a dia e no pico |

## Como rodar

No Claude Code, peça por nome, por exemplo:

- "Roda o agente `cliente-presente`."
- "Roda os 6 especialistas de UX e UI em paralelo e consolida os achados."
- "Roda todos os perfis e monta um plano do que falta, por prioridade."

Para os avaliadores verem o visual de verdade, antes da rodada vale tirar capturas da home, da /revenda, do blog e das telas do painel (desktop e 360 px) e salvar em `capturas/`. Sem capturas eles avaliam pelo código e pelo HTML de `http://localhost:3000`.

Os agentes não editam código, não enviam formulários e não fazem login: o painel é avaliado pela leitura das telas em `src/app/painel`. Para testar o painel clicando, é preciso uma conta de revendedor de teste num banco que não seja o de produção.

## Depois da rodada

Consolidar os relatórios em `relatorios/consolidado.md`: problemas que aparecem em vários perfis primeiro, depois críticos isolados, e por fim "o que falta" agrupado por tema (B2B, venda ao cliente final, confiança, painel, conteúdo).
