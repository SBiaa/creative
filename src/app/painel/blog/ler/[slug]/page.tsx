import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Artigo } from "@/components/blog/Artigo";
import { postRevendedor, type Post } from "@/lib/blog";
import { pool } from "@/lib/db";
import { ehEquipe } from "@/lib/papeis";
import { exigirSessao } from "@/lib/sessao";

export const metadata: Metadata = { title: "Conteúdo" };

export default function LerPostPage({ params }: PageProps<"/painel/blog/ler/[slug]">) {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Ler params={params} />
    </Suspense>
  );
}

// Revendedor lê posts publicados "só para revendedores". A equipe pode
// pré-visualizar qualquer post aqui, inclusive rascunho e público.
async function Ler({ params }: { params: PageProps<"/painel/blog/ler/[slug]">["params"] }) {
  const { slug } = await params;
  const { user } = await exigirSessao();
  const equipe = ehEquipe(user.role);
  let post: (Post & { minutos: number }) | null;
  if (equipe) {
    const { rows } = await pool.query<Post & { minutos: number }>(
      `select p.*, u.name as autor,
              greatest(1, round(array_length(regexp_split_to_array(regexp_replace(p.conteudo, '<[^>]+>', ' ', 'g'), '\\s+'), 1) / 200.0))::int as minutos
         from post p left join "user" u on u.id = p.autor_id where p.slug = $1`,
      [slug],
    );
    post = rows[0] ?? null;
  } else {
    post = await postRevendedor(slug);
  }
  if (!post) notFound();

  return (
    <div className="pn-card" style={{ padding: "clamp(20px, 5vw, 48px)" }}>
      <Artigo
        post={post}
        topo={
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <Link href="/painel/blog" className="pn-rotulo">
              ← {equipe ? "Blog" : "Conteúdos"}
            </Link>
            {equipe && (
              <span className="pn-selo">
                pré-visualização · {post.status === "publicado" ? "publicado" : "rascunho"} · {post.publico === "revendedores" ? "só revendedores" : "público"}
              </span>
            )}
          </div>
        }
      />
    </div>
  );
}
