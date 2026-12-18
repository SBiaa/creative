import { cacheLife, cacheTag } from "next/cache";
import { pool } from "./db";

export type Post = {
  id: string;
  slug: string;
  titulo: string;
  resumo: string | null;
  capa: string | null;
  conteudo: string;
  publico: "publico" | "revendedores";
  status: "rascunho" | "publicado";
  publicado_em: Date | null;
  updated_at: Date;
  autor: string | null;
};

export type ResumoPost = Omit<Post, "conteudo"> & { minutos: number };

export { PREFIXO_IMAGEM, urlImagem } from "./blog-imagem";

export const dataPost = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });

export { slugDe } from "./blog-slug";

const CAMPOS_RESUMO = `p.id, p.slug, p.titulo, p.resumo, p.capa, p.publico, p.status, p.publicado_em, p.updated_at,
  u.name as autor, greatest(1, round(array_length(regexp_split_to_array(regexp_replace(p.conteudo, '<[^>]+>', ' ', 'g'), '\\s+'), 1) / 200.0))::int as minutos`;

async function listar(publico: Post["publico"]) {
  const { rows } = await pool.query<ResumoPost>(
    `select ${CAMPOS_RESUMO} from post p left join "user" u on u.id = p.autor_id
      where p.status = 'publicado' and p.publico = $1 order by p.publicado_em desc limit 100`,
    [publico],
  );
  return rows;
}

async function buscar(slug: string, publico: Post["publico"]) {
  const { rows } = await pool.query<Post & { minutos: number }>(
    `select ${CAMPOS_RESUMO}, p.conteudo from post p left join "user" u on u.id = p.autor_id
      where p.slug = $1 and p.status = 'publicado' and p.publico = $2`,
    [slug, publico],
  );
  return rows[0] ?? null;
}

// Blog público: guardado em cache e renovado quando a equipe publica ou edita.
export async function postsPublicos() {
  "use cache";
  cacheTag("blog");
  cacheLife("hours");
  return listar("publico");
}

export async function postPublico(slug: string) {
  "use cache";
  cacheTag("blog");
  cacheLife("hours");
  return buscar(slug, "publico");
}

// Posts para revendedores: lidos na hora, só dentro do painel.
export const postsRevendedores = () => listar("revendedores");
export const postRevendedor = (slug: string) => buscar(slug, "revendedores");
