import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { dataPost, postsRevendedores } from "@/lib/blog";
import { pool } from "@/lib/db";
import { ehEquipe } from "@/lib/papeis";
import { exigirSessao } from "@/lib/sessao";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPainelPage() {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Lista />
    </Suspense>
  );
}

async function Lista() {
  const { user } = await exigirSessao();
  if (!ehEquipe(user.role)) return <ListaRevendedor />;

  const { rows } = await pool.query<{
    id: string;
    slug: string;
    titulo: string;
    publico: string;
    status: string;
    publicado_em: Date | null;
    updated_at: Date;
  }>(`select id, slug, titulo, publico, status, publicado_em, updated_at from post order by coalesce(publicado_em, updated_at) desc limit 300`);

  return (
    <>
      <div className="pn-acoes-topo">
        <div className="pn-cabeca">
          <h1>Blog</h1>
          <p>
            Posts para todo mundo aparecem em <a href="/blog" target="_blank" rel="noreferrer">/blog</a>. Posts só para revendedores ficam aqui no painel.
          </p>
        </div>
        <Link href="/painel/blog/novo" className="pn-btn pn-btn--laranja">
          + Novo post
        </Link>
      </div>
      {!rows.length ? (
        <p className="pn-card pn-vazio">Nenhum post ainda. Que tal o primeiro?</p>
      ) : (
        <ul className="pn-lista">
          {rows.map((p) => (
            <li key={p.id}>
              <Link href={`/painel/blog/${p.id}/editar`} className="pn-card pn-conversa">
                <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
                  <span className="pn-item__nome">{p.titulo}</span>
                  <span className="pn-item__info">
                    <span>{p.publico === "revendedores" ? "Só revendedores" : "Público"}</span>
                    <span>
                      {p.status === "publicado" && p.publicado_em ? `publicado em ${dataPost.format(p.publicado_em)}` : `editado em ${dataPost.format(p.updated_at)}`}
                    </span>
                  </span>
                </div>
                <span className={`pn-status pn-status--post-${p.status}`}>{p.status === "publicado" ? "Publicado" : "Rascunho"}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

async function ListaRevendedor() {
  const posts = await postsRevendedores();
  return (
    <>
      <div className="pn-cabeca">
        <h1>Conteúdos</h1>
        <p>
          Dicas e materiais só para revendedores. O blog aberto a todos fica em <a href="/blog" target="_blank" rel="noreferrer">/blog</a>.
        </p>
      </div>
      {!posts.length ? (
        <p className="pn-card pn-vazio">Nenhum conteúdo por enquanto. Logo tem novidade!</p>
      ) : (
        <ul className="pn-lista">
          {posts.map((p) => (
            <li key={p.id}>
              <Link href={`/painel/blog/ler/${p.slug}`} className="pn-card pn-conversa">
                <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
                  <span className="pn-item__nome">{p.titulo}</span>
                  {p.resumo && <span>{p.resumo}</span>}
                  <span className="pn-item__info">
                    {p.publicado_em && <span>{dataPost.format(p.publicado_em)}</span>}
                    <span>{p.minutos} min de leitura</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
