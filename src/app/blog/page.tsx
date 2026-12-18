import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { dataPost, postsPublicos } from "@/lib/blog";
import "./blog.css";

export const metadata: Metadata = {
  title: "Blog — !Creative studio",
  description: "Ideias de presente, novidades da !Creative e dicas para quem vende presentes personalizados.",
};

export default function BlogPage() {
  return (
    <div className="page">
      <Header base="/" />
      <main className="container blog">
        <div className="blog__topo">
          <h1>
            Blog da <em>!Creative</em>
          </h1>
          <p className="lead">Ideias de presente, novidades do ateliê e dicas para quem vende com a gente.</p>
        </div>
        <Suspense fallback={<p className="blog__vazio">Carregando…</p>}>
          <Lista />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

async function Lista() {
  const posts = await postsPublicos();
  if (!posts.length) return <p className="blog__vazio">Os primeiros posts estão chegando. Volte logo!</p>;
  return (
    <ul className="blog__lista">
      {posts.map((p) => (
        <li key={p.id}>
          <Link href={`/blog/${p.slug}`} className="cartao-post">
            {p.capa ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="cartao-post__capa" src={p.capa} alt="" loading="lazy" />
            ) : (
              <span className="cartao-post__sem-capa" aria-hidden="true">
                !
              </span>
            )}
            <span className="cartao-post__corpo">
              <span className="cartao-post__meta">
                {p.publicado_em && dataPost.format(p.publicado_em)} · {p.minutos} min
              </span>
              <h2 className="cartao-post__titulo">{p.titulo}</h2>
              {p.resumo && <span className="cartao-post__resumo">{p.resumo}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
