import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { ehEquipe } from "@/lib/papeis";
import { COMISSAO_PADRAO } from "@/lib/pedidos";
import { exigirSessao } from "@/lib/sessao";
import { redirect } from "next/navigation";
import { NovoPedido, type ProdutoCatalogo } from "./NovoPedido";

export const metadata: Metadata = { title: "Novo pedido" };

export default function NovoPedidoPage() {
  return (
    <>
      <div className="pn-cabeca">
        <Link href="/painel/pedidos" className="pn-rotulo">
          ← Pedidos
        </Link>
        <h1>Novo pedido</h1>
        <p>A equipe confirma pelo WhatsApp e você acompanha a produção aqui.</p>
      </div>
      <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
        <Formulario />
      </Suspense>
    </>
  );
}

async function Formulario() {
  const { user } = await exigirSessao();
  if (ehEquipe(user.role)) redirect("/painel/pedidos");
  const [produtos, conf] = await Promise.all([
    pool.query<ProdutoCatalogo>(
      `select id, categoria, nome, preco from produto where ativo and preco > 0 order by ordem, nome`,
    ),
    pool.query<{ comissao_pct: string }>(`select comissao_pct from revendedor where user_id = $1`, [user.id]),
  ]);
  if (!produtos.rows.length) {
    return <p className="pn-card pn-vazio">O catálogo ainda está sendo montado. Volte em breve!</p>;
  }
  const pct = conf.rows[0] ? Number(conf.rows[0].comissao_pct) : COMISSAO_PADRAO;
  return <NovoPedido produtos={produtos.rows} pct={pct} />;
}
