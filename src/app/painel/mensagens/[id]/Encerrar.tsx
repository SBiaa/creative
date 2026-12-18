"use client";

import { useTransition } from "react";
import { encerrarConversa } from "../actions";

export function Encerrar({ id, fechada }: { id: string; fechada: boolean }) {
  const [pendente, start] = useTransition();
  return (
    <button type="button" className="pn-btn pn-btn--linha" disabled={pendente} onClick={() => start(() => encerrarConversa(id, !fechada))}>
      {fechada ? "Reabrir" : "Encerrar conversa"}
    </button>
  );
}
