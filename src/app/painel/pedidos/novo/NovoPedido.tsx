"use client";

import { startTransition, useActionState, useMemo, useState } from "react";
import { comissaoDe, reais } from "@/lib/dinheiro";
import { criarPedido, type ResultadoPedido } from "../actions";

export type ProdutoCatalogo = { id: string; categoria: string; nome: string; preco: number };

type Linha = { chave: number; produtoId: string; quantidade: number };

export function NovoPedido({ produtos, pct }: { produtos: ProdutoCatalogo[]; pct: number }) {
  const [estado, acao, enviando] = useActionState<ResultadoPedido, FormData>(criarPedido, {});
  const [linhas, setLinhas] = useState<Linha[]>([{ chave: 1, produtoId: "", quantidade: 1 }]);
  const porId = useMemo(() => new Map(produtos.map((p) => [p.id, p])), [produtos]);
  const categorias = useMemo(() => [...new Set(produtos.map((p) => p.categoria))], [produtos]);

  const validas = linhas.filter((l) => porId.has(l.produtoId) && l.quantidade >= 1);
  const total = validas.reduce((s, l) => s + porId.get(l.produtoId)!.preco * l.quantidade, 0);

  function mudar(chave: number, campo: Partial<Linha>) {
    setLinhas((ls) => ls.map((l) => (l.chave === chave ? { ...l, ...campo } : l)));
  }

  return (
    // onSubmit em vez de action={…}: assim o React não limpa o formulário
    // quando o servidor devolve um erro.
    <form
      className="pn-card"
      style={{ display: "grid", gap: 18 }}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => acao(data));
      }}
    >
      <div className="pn-grid">
        <label className="pn-campo">
          Nome do cliente
          <input name="cliente_nome" required maxLength={120} autoComplete="off" />
        </label>
        <label className="pn-campo">
          Contato do cliente (opcional)
          <input name="cliente_contato" maxLength={60} placeholder="WhatsApp ou @" autoComplete="off" />
        </label>
      </div>

      <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 10 }}>
        <legend className="pn-rotulo" style={{ marginBottom: 8 }}>Itens</legend>
        <div className="pn-itens">
          {linhas.map((l, idx) => {
            const p = porId.get(l.produtoId);
            return (
              <div key={l.chave} className="pn-item-linha">
                <label className="pn-campo">
                  <span className={idx ? "pn-sr" : undefined}>Produto</span>
                  <select value={l.produtoId} onChange={(e) => mudar(l.chave, { produtoId: e.target.value })} required>
                    <option value="">Escolha…</option>
                    {categorias.map((c) => (
                      <optgroup key={c} label={c}>
                        {produtos
                          .filter((x) => x.categoria === c)
                          .map((x) => (
                            <option key={x.id} value={x.id}>
                              {x.nome} — {reais(x.preco)}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </label>
                <label className="pn-campo">
                  <span className={idx ? "pn-sr" : undefined}>Qtd.</span>
                  <input
                    type="number"
                    min={1}
                    max={999}
                    value={l.quantidade}
                    onChange={(e) => mudar(l.chave, { quantidade: Math.max(0, Number(e.target.value) || 0) })}
                    required
                  />
                </label>
                <div className="pn-campo" style={{ textAlign: "right" }}>
                  <span className={idx ? "pn-sr" : undefined}>Subtotal</span>
                  <span style={{ minHeight: 44, display: "grid", alignItems: "center", fontVariantNumeric: "tabular-nums" }}>
                    {p ? reais(p.preco * l.quantidade) : "—"}
                  </span>
                </div>
                <button
                  type="button"
                  className="pn-btn pn-btn--linha"
                  aria-label={`Remover item ${idx + 1}`}
                  disabled={linhas.length === 1}
                  onClick={() => setLinhas((ls) => ls.filter((x) => x.chave !== l.chave))}
                >
                  Remover
                </button>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          className="pn-btn pn-btn--linha"
          style={{ justifySelf: "start" }}
          onClick={() => setLinhas((ls) => [...ls, { chave: Math.max(...ls.map((x) => x.chave)) + 1, produtoId: "", quantidade: 1 }])}
        >
          + Adicionar item
        </button>
      </fieldset>

      <label className="pn-campo">
        Arte e personalização
        <textarea
          name="observacoes"
          rows={4}
          maxLength={2000}
          placeholder="Tema, nomes, frase, cores, data de entrega desejada…"
        />
      </label>

      <input
        type="hidden"
        name="itens"
        value={JSON.stringify(validas.map((l) => ({ produtoId: l.produtoId, quantidade: l.quantidade })))}
      />

      <div className="pn-total">
        <span>
          Total do pedido: <strong>{reais(total)}</strong>
        </span>
        <span>
          Sua comissão ({pct.toLocaleString("pt-BR")}%): <strong style={{ color: "var(--orange-text)" }}>{reais(comissaoDe(total, pct))}</strong>
        </span>
      </div>

      {estado.erro && (
        <p role="alert" className="pn-aviso">
          {estado.erro}
        </p>
      )}
      <button type="submit" className="pn-btn pn-btn--laranja" disabled={enviando || !validas.length} style={{ justifySelf: "end" }}>
        {enviando ? "Enviando…" : "Enviar pedido"}
      </button>
    </form>
  );
}
