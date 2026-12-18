import type { Metadata } from "next";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";
import { LinhaProduto } from "./LinhaProduto";

export const metadata: Metadata = { title: "Produtos" };

type Produto = { id: string; categoria: string; nome: string; preco: number; ativo: boolean };

export default function ProdutosPage() {
  return (
    <>
      <div className="pn-cabeca">
        <h1>Produtos e preços</h1>
        <p>
          Só produtos ativos aparecem para os revendedores no novo pedido. Mudar o preço vale para pedidos novos; os
          que já foram feitos guardam o preço da época.
        </p>
      </div>
      <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
        <Catalogo />
      </Suspense>
    </>
  );
}

function centavosParaCampo(c: number) {
  return c ? (c / 100).toFixed(2).replace(".", ",") : "";
}

async function Catalogo() {
  await exigirEquipe();
  const { rows } = await pool.query<Produto>(
    `select id, categoria, nome, preco, ativo from produto order by ordem, nome`,
  );
  const categorias = [...new Set(rows.map((p) => p.categoria))];

  return (
    <>
      <section className="pn-card" style={{ display: "grid", gap: 12 }}>
        <h2>Novo produto</h2>
        <LinhaProduto categorias={categorias} ativo />
      </section>
      {categorias.map((cat) => (
        <section key={cat} className="pn-card" style={{ display: "grid", gap: 8 }}>
          <h2>{cat}</h2>
          {rows
            .filter((p) => p.categoria === cat)
            .map((p) => (
              <LinhaProduto
                key={p.id}
                id={p.id}
                nome={p.nome}
                categoria={p.categoria}
                preco={centavosParaCampo(p.preco)}
                ativo={p.ativo}
                categorias={categorias}
              />
            ))}
        </section>
      ))}
    </>
  );
}
