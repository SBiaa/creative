import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";
import { EditorPost } from "../../Editor";

export const metadata: Metadata = { title: "Editar post" };

const UUID = /^[0-9a-f-]{36}$/i;

export default function EditarPostPage({ params }: PageProps<"/painel/blog/[id]/editar">) {
  return (
    <>
      <div className="pn-cabeca">
        <Link href="/painel/blog" className="pn-rotulo">
          ← Blog
        </Link>
        <h1>Editar post</h1>
      </div>
      <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
        <Form params={params} />
      </Suspense>
    </>
  );
}

async function Form({ params }: { params: PageProps<"/painel/blog/[id]/editar">["params"] }) {
  await exigirEquipe();
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const { rows } = await pool.query<{
    titulo: string;
    slug: string;
    resumo: string | null;
    capa: string | null;
    conteudo: string;
    publico: string;
    status: "rascunho" | "publicado";
  }>(`select titulo, slug, resumo, capa, conteudo, publico, status from post where id = $1`, [id]);
  const p = rows[0];
  if (!p) notFound();
  return <EditorPost key={id} inicial={{ id, ...p, resumo: p.resumo ?? "", capa: p.capa ?? "" }} />;
}
