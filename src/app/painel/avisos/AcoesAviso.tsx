"use client";

import { useTransition } from "react";
import { apagarAviso, fixarAviso } from "./actions";

export function AcoesAviso({ id, fixado }: { id: string; fixado: boolean }) {
  const [pendente, start] = useTransition();
  return (
    <div className="pn-item__acoes">
      <button type="button" className="pn-btn pn-btn--linha" disabled={pendente} onClick={() => start(() => fixarAviso(id, !fixado))}>
        {fixado ? "Desafixar" : "Fixar"}
      </button>
      <button
        type="button"
        className="pn-btn pn-btn--linha"
        disabled={pendente}
        onClick={() => {
          if (window.confirm("Apagar este aviso?")) start(() => apagarAviso(id));
        }}
      >
        Apagar
      </button>
    </div>
  );
}
