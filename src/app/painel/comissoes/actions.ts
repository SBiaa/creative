"use server";

import { revalidatePath } from "next/cache";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";

export type ResultadoComissao = { ok?: boolean; erro?: string };

export async function definirComissao(_: ResultadoComissao, data: FormData): Promise<ResultadoComissao> {
  await exigirEquipe();
  const userId = String(data.get("user_id") ?? "");
  const pct = Number(String(data.get("pct") ?? "").replace(",", "."));
  if (!Number.isFinite(pct) || pct < 0 || pct > 100) return { erro: "Use um número de 0 a 100." };
  await pool.query(
    `insert into revendedor (user_id, comissao_pct) values ($1, $2)
     on conflict (user_id) do update set comissao_pct = excluded.comissao_pct, updated_at = now()`,
    [userId, Math.round(pct * 100) / 100],
  );
  revalidatePath("/painel", "layout");
  return { ok: true };
}

// Quita de uma vez todas as comissões "a receber" (pedidos entregues e ainda
// não pagos) de um(a) revendedor(a).
export async function registrarPagamento(userId: string, observacao: string) {
  const { user } = await exigirEquipe();
  const client = await pool.connect();
  try {
    await client.query("begin");
    const { rows } = await client.query<{ id: string; comissao: number }>(
      `select id, comissao from pedido
        where revendedor_id = $1 and status = 'entregue' and pagamento_id is null
        for update`,
      [userId],
    );
    const valor = rows.reduce((s, r) => s + r.comissao, 0);
    if (!rows.length) {
      await client.query("rollback");
      return;
    }
    const { rows: pg } = await client.query<{ id: string }>(
      `insert into comissao_pagamento (revendedor_id, valor, observacao, criado_por, pago_em)
       values ($1, $2, nullif($3, ''), $4, (now() at time zone 'America/Sao_Paulo')::date) returning id`,
      [userId, valor, observacao.trim().slice(0, 200), user.id],
    );
    await client.query(`update pedido set pagamento_id = $1, updated_at = now() where id = any($2::uuid[])`, [
      pg[0].id,
      rows.map((r) => r.id),
    ]);
    await client.query("commit");
  } catch (e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
  revalidatePath("/painel", "layout");
}
