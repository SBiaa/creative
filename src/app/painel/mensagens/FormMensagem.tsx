"use client";

import { useActionState, useEffect, useRef } from "react";
import { TIPOS_CONVERSA } from "@/lib/mensagens";
import { novaConversa, responder, type EstadoMensagem } from "./actions";

export function FormNovaConversa({ tipoInicial }: { tipoInicial: string }) {
  const [estado, acao, pendente] = useActionState<EstadoMensagem, FormData>(novaConversa, {});
  return (
    <form action={acao} className="pn-card" style={{ display: "grid", gap: 14 }}>
      <fieldset className="pn-tipos">
        <legend>O que você quer mandar?</legend>
        {Object.entries(TIPOS_CONVERSA).map(([valor, rotulo]) => (
          <label key={valor}>
            <input type="radio" name="tipo" value={valor} defaultChecked={valor === tipoInicial} required />
            <span>{rotulo}</span>
          </label>
        ))}
      </fieldset>
      <label className="pn-campo">
        Assunto
        <input name="assunto" required maxLength={120} placeholder="Ex.: Caneca com foto da família" />
      </label>
      <label className="pn-campo">
        Mensagem
        <textarea name="texto" required maxLength={4000} rows={6} placeholder="Conte com detalhes. Se for ideia de produto, quem compraria e por quanto?" />
      </label>
      {estado.erro && (
        <p role="alert" className="pn-aviso">
          {estado.erro}
        </p>
      )}
      <button type="submit" className="pn-btn pn-btn--laranja" disabled={pendente} style={{ justifySelf: "start" }}>
        {pendente ? "Enviando…" : "Enviar"}
      </button>
    </form>
  );
}

export function FormResposta({ conversa, equipe }: { conversa: string; equipe: boolean }) {
  const [estado, acao, pendente] = useActionState<EstadoMensagem, FormData>(responder, {});
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (estado.ok) form.current?.reset();
  }, [estado]);
  return (
    <form ref={form} action={acao} className="pn-card" style={{ display: "grid", gap: 12 }}>
      <input type="hidden" name="conversa" value={conversa} />
      <label className="pn-campo">
        {equipe ? "Responder" : "Escrever mais"}
        <textarea name="texto" required maxLength={4000} rows={4} />
      </label>
      {estado.erro && (
        <p role="alert" className="pn-aviso">
          {estado.erro}
        </p>
      )}
      <button type="submit" className="pn-btn pn-btn--laranja" disabled={pendente} style={{ justifySelf: "start" }}>
        {pendente ? "Enviando…" : "Enviar"}
      </button>
    </form>
  );
}
