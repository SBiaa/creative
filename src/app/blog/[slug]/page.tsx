import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Artigo } from "@/components/blog/Artigo";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { postPublico, postsPublicos } from "@/lib/blog";
import "../blog.css";

// Gera no build as páginas dos posts que já existem; os novos são gerados na
// primeira visita e renovados quando a equipe edita.
export async function generateStaticParams() {
  const posts = await postsPublicos();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__vazio" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await postPublico((await params).slug);
  if (!post) return { title: "Post não encontrado — !Creative studio" };
  return {
    title: `${post.titulo} — Blog !Creative`,
    description: post.resumo ?? undefined,
    openGraph: { title: post.titulo, description: post.resumo ?? undefined, type: "article" },
  };
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <div className="page">
      <Header base="/" />
      <main className="container blog-post">
        <p className="blog-post__voltar">
          <Link href="/blog">← Todos os posts</Link>
        </p>
        <Suspense fallback={null}>
          <Conteudo params={params} />
        </Suspense>
        <aside className="blog-post__cta">
          <strong>Quer vender presentes com a !Creative?</strong>
          <p>Catálogo novo todo mês, arte única e comissão em cada venda.</p>
          <a className="btn btn--orange" href="/revenda">
            Quero revender
          </a>
        </aside>
      </main>
      <Footer />
    </div>
  );
}

async function Conteudo({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const post = await postPublico((await params).slug);
  if (!post) notFound();
  return <Artigo post={post} />;
}
