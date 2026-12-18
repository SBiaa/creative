import { after } from "next/server";
import { origemDoPedido } from "./convite";
import { reais } from "./dinheiro";
import { avisarEquipe, enviarEmail } from "./email";
import { pool } from "./db";
import { TIPOS_CONVERSA, type TipoConversa } from "./mensagens";
import { numeroPedido, ROTULO_PEDIDO, type StatusPedido } from "./pedidos";

// Avisos por e-mail disparados pelo painel. Todos rodam depois da resposta
// (after): quem clicou não espera o Gmail, e uma falha no envio não atrapalha.
// O endereço do site é lido antes, enquanto o pedido ainda está aberto.

function depois(fn: (origem: string) => Promise<unknown>) {
  const origem = origemDoPedido();
  after(async () => {
    try {
      await fn(await origem);
    } catch (e) {
      console.error("[email] aviso falhou:", e);
    }
  });
}

function trecho(texto: string, max = 600) {
  return texto.length > max ? `${texto.slice(0, max)}…` : texto;
}

export function avisarNovoCadastro(c: { nome: string; cidade: string; whatsapp: string; email: string }) {
  depois((origem) =>
    avisarEquipe({
      assunto: `Novo cadastro de revendedor(a): ${c.nome}`,
      titulo: "Chegou um cadastro novo",
      paragrafos: [
        `${c.nome}, de ${c.cidade}, quer revender a !Creative.`,
        `WhatsApp: ${c.whatsapp}${c.email ? `\nE-mail: ${c.email}` : ""}`,
      ],
      botao: { texto: "Ver cadastros", url: `${origem}/painel/cadastros` },
    }),
  );
}

export function avisarNovoPedido(p: { id: string; revendedor: string; cliente: string; total: number }) {
  depois(async (origem) => {
    const { rows } = await pool.query<{ numero: string }>(`select numero from pedido where id = $1`, [p.id]);
    const numero = rows[0] ? numeroPedido(rows[0].numero) : "";
    await avisarEquipe({
      assunto: `Pedido novo ${numero} de ${p.revendedor}`,
      titulo: `Pedido novo ${numero}`,
      paragrafos: [`${p.revendedor} registrou um pedido para ${p.cliente}, no total de ${reais(p.total)}.`],
      botao: { texto: "Abrir o pedido", url: `${origem}/painel/pedidos/${p.id}` },
    });
  });
}

// Equipe mudou o status: avisa quem fez o pedido.
export function avisarStatusPedido(id: string, status: StatusPedido) {
  depois(async (origem) => {
    const { rows } = await pool.query<{ numero: string; cliente_nome: string; email: string; nome: string }>(
      `select p.numero, p.cliente_nome, u.email, u.name as nome
         from pedido p join "user" u on u.id = p.revendedor_id
        where p.id = $1`,
      [id],
    );
    const p = rows[0];
    if (!p) return;
    const frase: Record<StatusPedido, string> = {
      recebido: "voltou para recebido",
      em_producao: "entrou em produção",
      pronto: "está pronto",
      entregue: "foi entregue. A comissão entra no fechamento do mês",
      cancelado: "foi cancelado",
    };
    await enviarEmail({
      para: p.email,
      assunto: `Pedido ${numeroPedido(p.numero)}: ${ROTULO_PEDIDO[status]}`,
      titulo: `Pedido ${numeroPedido(p.numero)}: ${ROTULO_PEDIDO[status]}`,
      paragrafos: [`Oi, ${p.nome.split(" ")[0]}!`, `O pedido de ${p.cliente_nome} ${frase[status]}.`],
      botao: { texto: "Ver o pedido", url: `${origem}/painel/pedidos/${id}` },
    });
  });
}

export function avisarNovaConversa(c: { id: string; revendedor: string; tipo: TipoConversa; assunto: string; texto: string }) {
  depois((origem) =>
    avisarEquipe({
      assunto: `${TIPOS_CONVERSA[c.tipo]} de ${c.revendedor}: ${c.assunto}`,
      titulo: `${TIPOS_CONVERSA[c.tipo]}: ${c.assunto}`,
      paragrafos: [`${c.revendedor} escreveu:`, trecho(c.texto)],
      botao: { texto: "Responder", url: `${origem}/painel/mensagens/${c.id}` },
    }),
  );
}

// Resposta numa conversa: da equipe vai para o(a) revendedor(a); do(a)
// revendedor(a) vai para a equipe.
export function avisarResposta(r: { conversaId: string; daEquipe: boolean; autor: string; texto: string }) {
  depois(async (origem) => {
    const { rows } = await pool.query<{ assunto: string; email: string; nome: string }>(
      `select c.assunto, u.email, u.name as nome
         from conversa c join "user" u on u.id = c.revendedor_id
        where c.id = $1`,
      [r.conversaId],
    );
    const c = rows[0];
    if (!c) return;
    const url = `${origem}/painel/mensagens/${r.conversaId}`;
    if (r.daEquipe) {
      await enviarEmail({
        para: c.email,
        assunto: `A !Creative respondeu: ${c.assunto}`,
        titulo: "Sua mensagem foi respondida",
        paragrafos: [`Oi, ${c.nome.split(" ")[0]}!`, `A equipe respondeu sobre "${c.assunto}":`, trecho(r.texto)],
        botao: { texto: "Ver a conversa", url },
      });
    } else {
      await avisarEquipe({
        assunto: `${r.autor} respondeu: ${c.assunto}`,
        titulo: `Resposta em "${c.assunto}"`,
        paragrafos: [`${r.autor} escreveu:`, trecho(r.texto)],
        botao: { texto: "Responder", url },
      });
    }
  });
}
