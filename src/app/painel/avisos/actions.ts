"use server";

import { revalidatePath } from "next/cache";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";

export type EstadoAviso = { erro?: string; ok?: boolean };

export async function publicarAviso(_: EstadoAviso, form: FormData): Promise<EstadoAviso> {
  const { user } = await exigirEquipe();
  const titulo = String(form.get("titulo") ?? "").trim().slice(0, 120);
  const texto = String(form.get("texto") ?? "").trim().slice(0, 4000);
  if (!titulo || !texto) return { erro: "Preencha o título e o texto." };
  await pool.query(
    `insert into aviso (titulo, texto, fixado, autor_id) values ($1, $2, $3, $4)`,
    [titulo, texto, form.get("fixado") === "on", user.id],
  );
  revalidatePath("/painel", "layout");
  return { ok: true };
}

export async function fixarAviso(id: string, fixado: boolean) {
  await exigirEquipe();
  await pool.query(`update aviso set fixado = $2 where id = $1`, [id, fixado]);
  revalidatePath("/painel", "layout");
}

export async function apagarAviso(id: string) {
  await exigirEquipe();
  await pool.query(`delete from aviso where id = $1`, [id]);
  revalidatePath("/painel", "layout");
}
