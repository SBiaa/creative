"use server";

import { revalidatePath } from "next/cache";
import { pool } from "@/lib/db";
import { paraCentavos } from "@/lib/dinheiro";
import { exigirEquipe } from "@/lib/sessao";

export type ResultadoProduto = { ok?: boolean; erro?: string };

function texto(data: FormData, nome: string, max = 120) {
  return String(data.get(nome) ?? "").trim().slice(0, max);
}

export async function salvarProduto(_: ResultadoProduto, data: FormData): Promise<ResultadoProduto> {
  await exigirEquipe();
  const id = texto(data, "id", 40);
  const nome = texto(data, "nome");
  const categoria = texto(data, "categoria", 60);
  const preco = paraCentavos(texto(data, "preco", 20));
  const ativo = data.get("ativo") === "on";

  if (!nome || !categoria) return { erro: "Preencha categoria e nome." };
  if (preco === null) return { erro: "Preço inválido. Use, por exemplo, 39,90." };
  if (ativo && preco === 0) return { erro: "Defina o preço antes de ativar." };

  if (id) {
    await pool.query(
      `update produto set nome = $2, categoria = $3, preco = $4, ativo = $5, updated_at = now() where id = $1`,
      [id, nome, categoria, preco, ativo],
    );
  } else {
    await pool.query(
      `insert into produto (nome, categoria, preco, ativo, ordem)
       values ($1, $2, $3, $4,
         coalesce((select max(ordem) + 1 from produto where categoria = $2),
                  (select coalesce(max(ordem), 0) + 10 from produto)))`,
      [nome, categoria, preco, ativo],
    );
  }
  revalidatePath("/painel", "layout");
  return { ok: true };
}
