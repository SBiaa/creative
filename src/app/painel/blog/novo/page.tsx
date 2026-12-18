import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { exigirEquipe } from "@/lib/sessao";
import { EditorPost } from "../Editor";

export const metadata: Metadata = { title: "Novo post" };

export default function NovoPostPage() {
  return (
    <>
      <div className="pn-cabeca">
        <Link href="/painel/blog" className="pn-rotulo">
          ← Blog
        </Link>
        <h1>Novo post</h1>
      </div>
      <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
        <Form />
      </Suspense>
    </>
  );
}

async function Form() {
  await exigirEquipe();
  return <EditorPost inicial={{ titulo: "", slug: "", resumo: "", capa: "", conteudo: "", publico: "publico", status: "rascunho" }} />;
}
