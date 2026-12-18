"use client";

import { useActionState, useEffect, useRef } from "react";
import { publicarAviso, type EstadoAviso } from "./actions";

export function NovoAviso() {
  const [estado, acao, pendente] = useActionState<EstadoAviso, FormData>(publicarAviso, {});
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (estado.ok) form.current?.reset();
  }, [estado]);
  return (
    <form ref={form} action={acao} className="pn-card" style={{ display: "grid", gap: 14 }}>
      <h2>Novo aviso</h2>
      <label className="pn-campo">
        Título
        <input name="titulo" required maxLength={120} placeholder="Ex.: Pedidos de Natal até dia 15" />
      </label>
      <label className="pn-campo">
        Texto
        <textarea name="texto" required maxLength={4000} rows={4} />
      </label>
      <label className="pn-check">
        <input type="checkbox" name="fixado" /> Fixar no topo
      </label>
      {estado.erro && (
        <p role="alert" className="pn-aviso">
          {estado.erro}
        </p>
      )}
      {estado.ok && (
        <p role="status" className="pn-aviso pn-aviso--ok">
          Aviso publicado para todos os revendedores.
        </p>
      )}
      <button type="submit" className="pn-btn pn-btn--laranja" disabled={pendente} style={{ justifySelf: "start" }}>
        {pendente ? "Publicando…" : "Publicar aviso"}
      </button>
    </form>
  );
}
