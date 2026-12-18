import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { auth } from "./auth";

const SETE_DIAS = 7 * 24 * 60 * 60 * 1000;

// Gera o link para a pessoa criar (ou trocar) a senha. Usa o mesmo token de
// "redefinir senha" do Better Auth, só que válido por 7 dias.
export async function criarLinkDeSenha(userId: string, origem?: string) {
  const ctx = await auth.$context;
  const token = randomBytes(24).toString("base64url");
  await ctx.internalAdapter.createVerificationValue({
    identifier: `reset-password:${token}`,
    value: userId,
    expiresAt: new Date(Date.now() + SETE_DIAS),
  });
  const base = origem ?? (await origemDoPedido());
  return `${base}/definir-senha?token=${token}`;
}

export async function origemDoPedido() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}
