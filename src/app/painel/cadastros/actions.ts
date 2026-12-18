"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { criarLinkDeSenha } from "@/lib/convite";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";

const STATUS = ["novo", "contatado", "aprovado", "recusado"] as const;

export type ResultadoAcesso = { link?: string; erro?: string };

export async function mudarStatus(id: string, status: string) {
  await exigirEquipe();
  // "aprovado" só pelo fluxo de criar acesso.
  if (!STATUS.includes(status as never) || status === "aprovado") return;
  await pool.query(
    `update cadastro_revenda set status = $2, updated_at = now() where id = $1 and status <> 'aprovado'`,
    [id, status],
  );
  revalidatePath("/painel", "layout");
}

// Aprova o cadastro: cria a conta de revendedor(a) (sem senha) e devolve o
// link para a pessoa criar a senha.
export async function aprovarCadastro(_: ResultadoAcesso, data: FormData): Promise<ResultadoAcesso> {
  await exigirEquipe();
  const id = String(data.get("id") ?? "");
  const email = String(data.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { erro: "Coloque um e-mail válido para criar o acesso." };
  }

  const { rows } = await pool.query<{ nome: string; user_id: string | null }>(
    `select nome, user_id from cadastro_revenda where id = $1`,
    [id],
  );
  const cadastro = rows[0];
  if (!cadastro) return { erro: "Cadastro não encontrado." };

  let userId = cadastro.user_id;
  if (!userId) {
    const existente = await pool.query<{ id: string; role: string | null }>(
      `select id, role from "user" where lower(email) = $1`,
      [email],
    );
    if (existente.rows[0]) {
      userId = existente.rows[0].id;
    } else {
      const { user } = await auth.api.createUser({
        body: { email, name: cadastro.nome, role: "revendedor" },
      });
      userId = user.id;
    }
  }

  await pool.query(
    `update cadastro_revenda
        set status = 'aprovado', email = $2, user_id = $3, updated_at = now()
      where id = $1`,
    [id, email, userId],
  );
  // Sem revalidar aqui: o cadastro sairia da lista "Novos" na hora e levaria
  // junto o link que a equipe ainda precisa enviar. A lista atualiza na
  // próxima navegação.
  return { link: await criarLinkDeSenha(userId) };
}

// Link novo para quem perdeu o primeiro ou esqueceu a senha.
export async function novoLinkDeAcesso(_: ResultadoAcesso, data: FormData): Promise<ResultadoAcesso> {
  await exigirEquipe();
  const { rows } = await pool.query<{ user_id: string | null }>(
    `select user_id from cadastro_revenda where id = $1`,
    [String(data.get("id") ?? "")],
  );
  const userId = rows[0]?.user_id;
  if (!userId) return { erro: "Esse cadastro ainda não tem acesso criado." };
  return { link: await criarLinkDeSenha(userId) };
}
