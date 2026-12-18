"use client";

import { useTransition } from "react";
import { mudarStatusPedido } from "../actions";

export function MudarStatus({ id, status, rotulo, perigo, confirmar }: {
  id: string;
  status: string;
  rotulo: string;
  perigo?: boolean;
  confirmar?: string;
}) {
  const [pendente, start] = useTransition();
  return (
    <button
      type="button"
      className={`pn-btn ${perigo ? "pn-btn--linha" : ""}`}
      disabled={pendente}
      onClick={() => {
        if (confirmar && !window.confirm(confirmar)) return;
        start(() => mudarStatusPedido(id, status));
      }}
    >
      {pendente ? "Salvando…" : rotulo}
    </button>
  );
}
