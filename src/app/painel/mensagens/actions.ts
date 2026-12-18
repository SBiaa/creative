"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { avisarNovaConversa, avisarResposta } from "@/lib/avisos-email";
import { pool } from "@/lib/db";
import { marcarLido } from "@/lib/leitura";
import { TIPOS_CONVERSA, type TipoConversa } from "@/lib/mensagens";
import { ehEquipe } from "@/lib/papeis";
import { exigirEquipe, exigirSessao } from "@/lib/sessao";

export type EstadoMensagem = { erro?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;

// Revendedor abre uma conversa nova (dúvida, sugestão ou ideia).
export async function novaConversa(_: EstadoMensagem, form: FormData): Promise<EstadoMensagem> {
  const { user } = await exigirSessao();
  if (ehEquipe(user.role)) return { erro: "Só revendedores abrem conversas por aqui." };
  const tipo = String(form.get("tipo") ?? "");
  const assunto = String(form.get("assunto") ?? "").trim().slice(0, 120);
  const texto = String(form.get("texto") ?? "").trim().slice(0, 4000);
  if (!(tipo in TIPOS_CONVERSA)) return { erro: "Escolha o tipo da mensagem." };
  if (!assunto || !texto) return { erro: "Preencha o assunto e a mensagem." };

  const cliente = await pool.connect();
  let id: string;
  try {
    await cliente.query("begin");
    const r = await cliente.query<{ id: string }>(
      `insert into conversa (revendedor_id, tipo, assunto) values ($1, $2, $3) returning id`,
      [user.id, tipo, assunto],
    );
    id = r.rows[0].id;
    await cliente.query(
      `insert into conversa_mensagem (conversa_id, autor_id, da_equipe, texto) values ($1, $2, false, $3)`,
      [id, user.id, texto],
    );
    await cliente.query("commit");
  } catch (e) {
    await cliente.query("rollback");
    throw e;
  } finally {
    cliente.release();
  }
  await marcarLido(user.id, `conversa:${id}`);
  avisarNovaConversa({ id, revendedor: user.name, tipo: tipo as TipoConversa, assunto, texto });
  revalidatePath("/painel", "layout");
  redirect(`/painel/mensagens/${id}`);
}

// Responder: equipe em qualquer conversa, revendedor só nas suas.
export async function responder(_: EstadoMensagem, form: FormData): Promise<EstadoMensagem> {
  const { user } = await exigirSessao();
  const id = String(form.get("conversa") ?? "");
  const texto = String(form.get("texto") ?? "").trim().slice(0, 4000);
  if (!UUID.test(id)) return { erro: "Conversa inválida." };
  if (!texto) return { erro: "Escreva a mensagem." };
  const equipe = ehEquipe(user.role);

  const { rows } = await pool.query<{ revendedor_id: string }>(`select revendedor_id from conversa where id = $1`, [id]);
  if (!rows[0] || (!equipe && rows[0].revendedor_id !== user.id)) return { erro: "Conversa não encontrada." };

  await pool.query(
    `insert into conversa_mensagem (conversa_id, autor_id, da_equipe, texto) values ($1, $2, $3, $4)`,
    [id, user.id, equipe, texto],
  );
  await pool.query(`update conversa set status = $2, updated_at = now() where id = $1`, [id, equipe ? "respondida" : "aberta"]);
  await marcarLido(user.id, `conversa:${id}`);
  avisarResposta({ conversaId: id, daEquipe: equipe, autor: user.name, texto });
  revalidatePath("/painel", "layout");
  return { ok: true };
}

export async function encerrarConversa(id: string, encerrar: boolean) {
  await exigirEquipe();
  if (!UUID.test(id)) return;
  await pool.query(
    `update conversa set status = case when $2 then 'fechada'
       else (case when (select da_equipe from conversa_mensagem where conversa_id = $1 order by created_at desc limit 1)
                  then 'respondida' else 'aberta' end) end
     where id = $1`,
    [id, encerrar],
  );
  revalidatePath("/painel", "layout");
}
