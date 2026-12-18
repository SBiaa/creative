"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { whatsappLink } from "@/lib/site";

export function FormEsqueci() {
  const [enviado, setEnviado] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    setEnviando(true);
    setErro("");
    const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/definir-senha" });
    setEnviando(false);
    if (error) {
      setErro(error.status === 429 ? "Muitas tentativas. Espere um minuto e tente de novo." : "Não deu para pedir agora. Tente de novo.");
      return;
    }
    setEnviado(email);
  }

  if (enviado) {
    // Mesma resposta com ou sem conta: não revela quem tem acesso.
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <p role="status" className="pn-aviso pn-aviso--ok">
          Se {enviado} tiver acesso ao painel, o link chega em alguns minutos. Olhe também a caixa de spam.
        </p>
        <p className="pn-entrar__rodape">
          Não chegou?{" "}
          <a href={whatsappLink("Oi! Esqueci minha senha do painel da !Creative e o e-mail não chegou.")}>
            Fala com a gente no WhatsApp
          </a>
          .
        </p>
        <Link href="/entrar" className="pn-btn pn-btn--linha">
          Voltar para entrar
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <label className="pn-campo">
        E-mail
        <input type="email" name="email" autoComplete="email" required />
      </label>
      {erro && (
        <p role="alert" className="pn-aviso">
          {erro}
        </p>
      )}
      <button type="submit" className="pn-btn" disabled={enviando}>
        {enviando ? "Enviando…" : "Mandar link"}
      </button>
      <p className="pn-entrar__rodape">
        Lembrou? <Link href="/entrar">Voltar para entrar</Link>
      </p>
    </form>
  );
}
