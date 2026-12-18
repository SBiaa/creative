import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FormNovaConversa } from "../FormMensagem";

export const metadata: Metadata = { title: "Nova mensagem" };

export default function NovaMensagemPage({ searchParams }: PageProps<"/painel/mensagens/nova">) {
  return (
    <>
      <div className="pn-cabeca">
        <Link href="/painel/mensagens" className="pn-rotulo">
          ← Mensagens
        </Link>
        <h1>Nova mensagem</h1>
        <p>A equipe responde por aqui, e você vê a resposta no painel.</p>
      </div>
      <Suspense fallback={null}>
        <Form searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Form({ searchParams }: { searchParams: PageProps<"/painel/mensagens/nova">["searchParams"] }) {
  const { tipo } = await searchParams;
  return <FormNovaConversa tipoInicial={typeof tipo === "string" ? tipo : "duvida"} />;
}
