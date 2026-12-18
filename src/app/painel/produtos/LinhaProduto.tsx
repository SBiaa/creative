"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import { salvarProduto, type ResultadoProduto } from "./actions";

type Props = {
  id?: string;
  nome?: string;
  categoria?: string;
  preco?: string;
  ativo?: boolean;
  categorias: string[];
};

// Uma linha editável do catálogo. Sem id = formulário de produto novo.
export function LinhaProduto({ id, nome = "", categoria = "", preco = "", ativo = false, categorias }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [mudou, setMudou] = useState(false);
  const [estado, acao, salvando] = useActionState<ResultadoProduto, FormData>(async (antes, data) => {
    const r = await salvarProduto(antes, data);
    if (r.ok && !id) form.current?.reset();
    return r;
  }, {});

  return (
    <form
      ref={form}
      className="pn-produto"
      onChange={() => setMudou(true)}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setMudou(false);
        startTransition(() => acao(data));
      }}
    >
      {id && <input type="hidden" name="id" value={id} />}
      <label className="pn-campo">
        <span className={id ? "pn-sr" : undefined}>Categoria</span>
        <input name="categoria" defaultValue={categoria} list="pn-categorias" required maxLength={60} />
      </label>
      <label className="pn-campo">
        <span className={id ? "pn-sr" : undefined}>Nome</span>
        <input name="nome" defaultValue={nome} required maxLength={120} />
      </label>
      <label className="pn-campo">
        <span className={id ? "pn-sr" : undefined}>Preço (R$)</span>
        <input name="preco" defaultValue={preco} inputMode="decimal" placeholder="0,00" required />
      </label>
      <label className="pn-check">
        <input type="checkbox" name="ativo" defaultChecked={ativo} />
        Ativo
      </label>
      <button type="submit" className={`pn-btn ${id ? "pn-btn--linha" : ""}`} disabled={salvando || (Boolean(id) && !mudou && !estado.erro)}>
        {salvando ? "Salvando…" : id ? (estado.ok && !mudou ? "Salvo" : "Salvar") : "Adicionar"}
      </button>
      {estado.erro && (
        <p role="alert" className="pn-aviso pn-produto__erro">
          {estado.erro}
        </p>
      )}
      <datalist id="pn-categorias">
        {categorias.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>
    </form>
  );
}
