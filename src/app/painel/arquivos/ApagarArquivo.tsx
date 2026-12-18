"use client";

import { useTransition } from "react";
import { apagarArquivo } from "./actions";

export function ApagarArquivo({ id, titulo }: { id: string; titulo: string }) {
  const [pendente, start] = useTransition();
  return (
    <button
      type="button"
      className="pn-btn pn-btn--linha"
      disabled={pendente}
      onClick={() => {
        if (window.confirm(`Apagar "${titulo}"? Os revendedores deixam de ver e o arquivo some de vez.`)) {
          start(() => apagarArquivo(id));
        }
      }}
    >
      {pendente ? "Apagando…" : "Apagar"}
    </button>
  );
}
