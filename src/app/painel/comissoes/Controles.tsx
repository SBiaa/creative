"use client";

import { startTransition, useActionState, useState, useTransition } from "react";
import { reais } from "@/lib/dinheiro";
import { definirComissao, registrarPagamento, type ResultadoComissao } from "./actions";

export function CampoComissao({ userId, pct }: { userId: string; pct: number }) {
  const [mudou, setMudou] = useState(false);
  const [estado, acao, salvando] = useActionState<ResultadoComissao, FormData>(definirComissao, {});
  return (
    <form
      style={{ display: "flex", gap: 6, alignItems: "center" }}
      onChange={() => setMudou(true)}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setMudou(false);
        startTransition(() => acao(data));
      }}
    >
      <input type="hidden" name="user_id" value={userId} />
      <label className="pn-campo" style={{ width: 84 }}>
        <span className="pn-sr">Comissão em %</span>
        <input name="pct" defaultValue={pct.toLocaleString("pt-BR")} inputMode="decimal" style={{ minHeight: 36, padding: "6px 10px" }} />
      </label>
      <span>%</span>
      {(mudou || estado.erro) && (
        <button type="submit" className="pn-btn pn-btn--linha" disabled={salvando} style={{ minHeight: 36 }}>
          Salvar
        </button>
      )}
      {estado.erro && <span role="alert" className="pn-aviso">{estado.erro}</span>}
    </form>
  );
}

export function BotaoPagar({ userId, nome, valor }: { userId: string; nome: string; valor: number }) {
  const [pendente, start] = useTransition();
  return (
    <button
      type="button"
      className="pn-btn pn-btn--laranja"
      disabled={pendente || valor <= 0}
      onClick={() => {
        const obs = window.prompt(
          `Registrar pagamento de ${reais(valor)} para ${nome}?\n\nObservação (opcional, ex.: Pix de dezembro):`,
          "",
        );
        if (obs === null) return;
        start(() => registrarPagamento(userId, obs));
      }}
    >
      {pendente ? "Registrando…" : "Registrar pagamento"}
    </button>
  );
}
