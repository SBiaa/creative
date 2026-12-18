"use server";

import { del, head } from "@vercel/blob";
import { revalidatePath } from "next/cache";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";

const CATEGORIAS = ["catalogo", "divulgacao", "outros"] as const;

type NovoArquivo = {
  pathname: string;
  titulo: string;
  descricao: string;
  categoria: string;
  nomeArquivo: string;
};

// Depois que o navegador enviou o arquivo ao Blob, registra no painel.
export async function registrarArquivo(a: NovoArquivo): Promise<{ erro?: string }> {
  const { user } = await exigirEquipe();
  if (!a.pathname.startsWith("arquivos/")) return { erro: "Arquivo inválido." };
  const titulo = a.titulo.trim().slice(0, 120);
  if (!titulo) return { erro: "Dê um título ao arquivo." };
  const categoria = (CATEGORIAS as readonly string[]).includes(a.categoria) ? a.categoria : "outros";

  // Confere no Blob que o arquivo existe e pega tamanho e tipo de lá.
  const info = await head(a.pathname);
  await pool.query(
    `insert into arquivo (titulo, descricao, categoria, pathname, nome_arquivo, tamanho, tipo, criado_por)
     values ($1, nullif($2, ''), $3, $4, $5, $6, $7, $8)`,
    [titulo, a.descricao.trim().slice(0, 500), categoria, a.pathname, a.nomeArquivo.slice(0, 200), info.size, info.contentType, user.id],
  );
  revalidatePath("/painel", "layout");
  return {};
}

export async function apagarArquivo(id: string) {
  await exigirEquipe();
  const { rows } = await pool.query<{ pathname: string }>(`delete from arquivo where id = $1 returning pathname`, [id]);
  if (rows[0]) await del(rows[0].pathname);
  revalidatePath("/painel", "layout");
}
