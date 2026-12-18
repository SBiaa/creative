import type { Metadata } from "next";
import { Suspense } from "react";
import { marcarLido } from "@/lib/leitura";
import { ehEquipe } from "@/lib/papeis";
import { exigirSessao } from "@/lib/sessao";
import { buscarAvisos, CartaoAviso } from "@/components/painel/Avisos";
import { AcoesAviso } from "./AcoesAviso";
import { NovoAviso } from "./NovoAviso";

export const metadata: Metadata = { title: "Avisos" };

export default function AvisosPage() {
  return (
    <>
      <div className="pn-cabeca">
        <h1>Avisos</h1>
        <p>Recados da equipe para todos os revendedores.</p>
      </div>
      <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
        <Lista />
      </Suspense>
    </>
  );
}

async function Lista() {
  const { user } = await exigirSessao();
  const equipe = ehEquipe(user.role);
  const avisos = await buscarAvisos(user.id);
  if (!equipe) await marcarLido(user.id, "avisos");
  return (
    <>
      {equipe && <NovoAviso />}
      {!avisos.length && <p className="pn-card pn-vazio">Nenhum aviso por enquanto.</p>}
      {avisos.map((a) => (
        <CartaoAviso key={a.id} a={equipe ? { ...a, novo: false } : a} acoes={equipe ? <AcoesAviso id={a.id} fixado={a.fixado} /> : undefined} />
      ))}
    </>
  );
}
