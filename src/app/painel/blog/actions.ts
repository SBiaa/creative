"use server";

import { del } from "@vercel/blob";
import { revalidatePath, updateTag } from "next/cache";
import sanitizeHtml from "sanitize-html";
import { limparHtml as limpar } from "@/lib/limpar-html";
import { slugDe } from "@/lib/blog";
import { PREFIXO_IMAGEM, pathnameDaUrl } from "@/lib/blog-imagem";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";

export type DadosPost = {
  id?: string;
  titulo: string;
  slug: string;
  resumo: string;
  capa: string;
  conteudo: string;
  publico: string;
  status: string;
};

export type ResultadoPost = { erro?: string; id?: string; slug?: string };

const UUID = /^[0-9a-f-]{36}$/i;

function imagensDe(post: { capa: string | null; conteudo: string }) {
  const urls = [...post.conteudo.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  if (post.capa) urls.push(post.capa);
  return urls.map(pathnameDaUrl).filter((p): p is string => !!p);
}

function atualizarTelas() {
  updateTag("blog");
  revalidatePath("/painel", "layout");
}

export async function salvarPost(d: DadosPost): Promise<ResultadoPost> {
  const { user } = await exigirEquipe();
  const titulo = d.titulo.trim().slice(0, 160);
  if (!titulo) return { erro: "Dê um título ao post." };
  const conteudo = limpar(d.conteudo);
  const publicar = d.status === "publicado";
  if (publicar && !sanitizeHtml(conteudo, { allowedTags: [], allowedAttributes: {} }).trim()) {
    return { erro: "Escreva o texto antes de publicar." };
  }
  const publico = d.publico === "revendedores" ? "revendedores" : "publico";
  const resumo = d.resumo.trim().slice(0, 300);
  const capa = d.capa.startsWith(PREFIXO_IMAGEM) ? d.capa : "";
  let slug = slugDe(d.slug || titulo) || "post";
  if (d.id && !UUID.test(d.id)) return { erro: "Post inválido." };

  // Endereço único: se já existir, acrescenta -2, -3…
  const { rows: iguais } = await pool.query<{ slug: string }>(
    `select slug from post where (slug = $1 or slug ~ ('^' || $1 || '-[0-9]+$')) and id is distinct from $2`,
    [slug, d.id ?? null],
  );
  if (iguais.some((r) => r.slug === slug)) {
    let n = 2;
    while (iguais.some((r) => r.slug === `${slug}-${n}`)) n++;
    slug = `${slug}-${n}`;
  }

  const valores = [titulo, slug, resumo || null, capa || null, conteudo, publico, publicar ? "publicado" : "rascunho"];
  let id = d.id;
  if (id) {
    const r = await pool.query(
      `update post set titulo = $2, slug = $3, resumo = $4, capa = $5, conteudo = $6, publico = $7, status = $8,
              publicado_em = case when $8 = 'publicado' then coalesce(publicado_em, now()) else publicado_em end,
              updated_at = now()
        where id = $1`,
      [id, ...valores],
    );
    if (!r.rowCount) return { erro: "Post não encontrado." };
  } else {
    const r = await pool.query<{ id: string }>(
      `insert into post (titulo, slug, resumo, capa, conteudo, publico, status, publicado_em, autor_id)
       values ($1, $2, $3, $4, $5, $6, $7, case when $7 = 'publicado' then now() end, $8) returning id`,
      [...valores, user.id],
    );
    id = r.rows[0].id;
  }
  atualizarTelas();
  return { id, slug };
}

export async function apagarPost(id: string): Promise<ResultadoPost> {
  await exigirEquipe();
  if (!UUID.test(id)) return { erro: "Post inválido." };
  const { rows } = await pool.query<{ capa: string | null; conteudo: string }>(`delete from post where id = $1 returning capa, conteudo`, [id]);
  const imagens = rows[0] ? imagensDe(rows[0]) : [];
  if (imagens.length) await del(imagens).catch(() => {});
  atualizarTelas();
  return {};
}
