"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { whatsappLink } from "@/lib/site";

export function FormEntrar() {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setEnviando(true);
    setErro("");
    const { error } = await authClient.signIn.email({
      email: String(data.get("email") ?? "").trim(),
      password: String(data.get("senha") ?? ""),
    });
    if (error) {
      setEnviando(false);
      setErro(
        error.status === 429
          ? "Muitas tentativas. Espere um minuto e tente de novo."
          : "E-mail ou senha não conferem.",
      );
      return;
    }
    router.replace("/painel");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit}>
      <label className="pn-campo">
        E-mail
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label className="pn-campo">
        Senha
        <input type="password" name="senha" autoComplete="current-password" required />
      </label>
      {erro && (
        <p role="alert" className="pn-aviso">
          {erro}
        </p>
      )}
      <button type="submit" className="pn-btn" disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </button>
      <p className="pn-entrar__rodape">
        Esqueceu a senha?{" "}
        <a href={whatsappLink("Oi! Esqueci minha senha do painel da !Creative.")}>
          Fala com a gente no WhatsApp
        </a>{" "}
        que mandamos um link novo.
      </p>
    </form>
  );
}
