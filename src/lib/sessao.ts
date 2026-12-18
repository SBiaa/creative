import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { ehEquipe } from "./papeis";

// Uma leitura de sessão por pedido, mesmo chamada em layout e página.
export const getSessao = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

export async function exigirSessao() {
  const sessao = await getSessao();
  if (!sessao) redirect("/entrar");
  return sessao;
}

export async function exigirEquipe() {
  const sessao = await exigirSessao();
  if (!ehEquipe(sessao.user.role)) redirect("/painel");
  return sessao;
}
