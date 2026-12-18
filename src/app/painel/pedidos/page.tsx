import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { reais } from "@/lib/dinheiro";
import { ehEquipe } from "@/lib/papeis";
import { numeroPedido, ROTULO_PEDIDO, STATUS_PEDIDO, type StatusPedido } from "@/lib/pedidos";
import { exigirSessao } from "@/lib/sessao";

export const metadata: Metadata = { title: "Pedidos" };

type Linha = {
  id: string;
  numero: string;
  cliente_nome: string;
  status: StatusPedido;
  total: number;
  comissao: number;
  created_at: Date;
  revendedor: string;
  itens: number;
};

const ABERTOS = ["recebido", "em_producao", "pronto"];

export default function PedidosPage({ searchParams }: PageProps<"/painel/pedidos">) {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Pedidos searchParams={searchParams} />
    </Suspense>
  );
}

async function Pedidos({ searchParams }: { searchParams: PageProps<"/painel/pedidos">["searchParams"] }) {
  const { user } = await exigirSessao();
  const equipe = ehEquipe(user.role);
  const { status: s } = await searchParams;
  const filtros = ["abertos", ...STATUS_PEDIDO, "todos"] as const;
  const filtro = typeof s === "string" && (filtros as readonly string[]).includes(s) ? s : "abertos";

  const { rows } = await pool.query<Linha>(
    `select p.id, p.numero, p.cliente_nome, p.status, p.total, p.comissao, p.created_at,
            u.name as revendedor,
            (select coalesce(sum(quantidade), 0)::int from pedido_item i where i.pedido_id = p.id) as itens
       from pedido p
       join "user" u on u.id = p.revendedor_id
      where ($1 or p.revendedor_id = $2)
        and ($3 = 'todos' or ($3 = 'abertos' and p.status = any($4)) or p.status = $3)
      order by p.created_at desc
      limit 300`,
    [equipe, user.id, filtro, ABERTOS],
  );
  const { rows: contagem } = await pool.query<{ status: string; total: number }>(
    `select status, count(*)::int as total from pedido where ($1 or revendedor_id = $2) group by status`,
    [equipe, user.id],
  );
  const conta = (v: string) =>
    contagem
      .filter((c) => v === "todos" || c.status === v || (v === "abertos" && ABERTOS.includes(c.status)))
      .reduce((n, c) => n + c.total, 0);

  const data = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", timeZone: "America/Sao_Paulo" });
  const rotulo = (v: string) => (v === "abertos" ? "Em andamento" : v === "todos" ? "Todos" : ROTULO_PEDIDO[v as StatusPedido]);

  return (
    <>
      <div className="pn-acoes-topo">
        <div className="pn-cabeca">
          <h1>{equipe ? "Pedidos" : "Meus pedidos"}</h1>
          <p>{equipe ? "Pedidos de todos os revendedores." : "Registre os pedidos dos seus clientes e acompanhe a produção."}</p>
        </div>
        {!equipe && (
          <Link href="/painel/pedidos/novo" className="pn-btn pn-btn--laranja">
            + Novo pedido
          </Link>
        )}
      </div>

      <nav className="pn-filtros" aria-label="Filtrar pedidos">
        {filtros.map((v) => (
          <Link key={v} href={`/painel/pedidos?status=${v}`} aria-current={v === filtro ? "page" : undefined}>
            {rotulo(v)} <small>{conta(v)}</small>
          </Link>
        ))}
      </nav>

      {rows.length === 0 ? (
        <p className="pn-card pn-vazio">
          {equipe ? "Nenhum pedido aqui." : "Nenhum pedido aqui ainda. Que tal registrar o primeiro?"}
        </p>
      ) : (
        <div className="pn-card pn-rolar">
          <table className="pn-tabela">
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Cliente</th>
                {equipe && <th>Revendedor(a)</th>}
                <th>Status</th>
                <th className="num">Itens</th>
                <th className="num">Total</th>
                <th className="num">Comissão</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link href={`/painel/pedidos/${p.id}`}>{numeroPedido(p.numero)}</Link>
                    <div className="pn-rotulo" style={{ textTransform: "none", letterSpacing: 0 }}>
                      {data.format(p.created_at)}
                    </div>
                  </td>
                  <td>{p.cliente_nome}</td>
                  {equipe && <td>{p.revendedor}</td>}
                  <td>
                    <span className={`pn-status pn-status--${p.status}`}>{ROTULO_PEDIDO[p.status]}</span>
                  </td>
                  <td className="num">{p.itens}</td>
                  <td className="num">{reais(p.total)}</td>
                  <td className="num">{reais(p.comissao)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
