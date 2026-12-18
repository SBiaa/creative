"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { whatsappLink } from "@/lib/site";

export function FormSenha() {
  const token = useSearchParams().get("token") ?? "";
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [pronto, setPronto] = useState(false);

  if (!token) {
    return (
      <p className="pn-aviso">
        Esse link está incompleto. Abra de novo o link que você recebeu ou{" "}
        <a href={whatsappLink("Oi! Preciso de um link novo para criar minha senha do painel.")}>
          peça um novo no WhatsApp
        </a>
        .
      </p>
    );
  }

  if (pronto) {
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <p role="status" className="pn-aviso pn-aviso--ok">
          Senha criada!
        </p>
        <Link href="/entrar" className="pn-btn">
          Entrar no painel
        </Link>
      </div>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const senha = String(data.get("senha") ?? "");
    if (senha !== String(data.get("confirmar") ?? "")) {
      setErro("As duas senhas não estão iguais.");
      return;
    }
    setEnviando(true);
    setErro("");
    const { error } = await authClient.resetPassword({ newPassword: senha, token });
    setEnviando(false);
    if (error) {
      setErro(
        error.code === "INVALID_TOKEN"
          ? "Esse link já foi usado ou venceu. Peça um novo em “Esqueci minha senha”."
          : error.code === "PASSWORD_TOO_SHORT"
            ? "A senha precisa ter pelo menos 8 caracteres."
            : "Não deu para salvar a senha. Tente de novo.",
      );
      return;
    }
    setPronto(true);
  }

  return (
    <form onSubmit={onSubmit}>
      <label className="pn-campo">
        Nova senha
        <input type="password" name="senha" autoComplete="new-password" minLength={8} required />
      </label>
      <label className="pn-campo">
        Repita a senha
        <input type="password" name="confirmar" autoComplete="new-password" minLength={8} required />
      </label>
      {erro && (
        <p role="alert" className="pn-aviso">
          {erro}
        </p>
      )}
      <button type="submit" className="pn-btn" disabled={enviando}>
        {enviando ? "Salvando…" : "Salvar senha"}
      </button>
    </form>
  );
}
