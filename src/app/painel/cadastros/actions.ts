"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { criarLinkDeSenha } from "@/lib/convite";
import { pool } from "@/lib/db";
import { enviarEmail } from "@/lib/email";
import { exigirEquipe } from "@/lib/sessao";

const STATUS = ["novo", "contatado", "aprovado", "recusado"] as const;

// enviadoPara: e-mail para onde o convite foi mandado (vazio se não deu).
export type ResultadoAcesso = { link?: string; erro?: string; enviadoPara?: string };

async function mandarConvite(email: string, nome: string, link: string) {
  const ok = await enviarEmail({
    para: email,
    assunto: "Seu acesso ao painel de revendedor(a) !Creative",
    titulo: "Bem-vindo(a) à !Creative!",
    paragrafos: [
      `Oi, ${nome.split(" ")[0]}!`,
      "Seu cadastro de revendedor(a) foi aprovado. No painel você registra pedidos, acompanha suas comissões e baixa os catálogos e artes para divulgar.",
      "Para começar, crie sua senha pelo botão abaixo. O link vale por 7 dias.",
    ],
    botao: { texto: "Criar minha senha", url: link },
    nota: `Depois é só entrar com este e-mail (${email}).`,
  });
  return ok ? email : undefined;
}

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
  const link = await criarLinkDeSenha(userId);
  return { link, enviadoPara: await mandarConvite(email, cadastro.nome, link) };
}

// Link novo para quem perdeu o primeiro ou esqueceu a senha.
export async function novoLinkDeAcesso(_: ResultadoAcesso, data: FormData): Promise<ResultadoAcesso> {
  await exigirEquipe();
  const { rows } = await pool.query<{ user_id: string | null; email: string; nome: string }>(
    `select c.user_id, u.email, u.name as nome
       from cadastro_revenda c join "user" u on u.id = c.user_id
      where c.id = $1`,
    [String(data.get("id") ?? "")],
  );
  const conta = rows[0];
  if (!conta?.user_id) return { erro: "Esse cadastro ainda não tem acesso criado." };
  const link = await criarLinkDeSenha(conta.user_id);
  return { link, enviadoPara: await mandarConvite(conta.email, conta.nome, link) };
}
