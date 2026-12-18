import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { reais } from "@/lib/dinheiro";
import { ehEquipe } from "@/lib/papeis";
import { COMISSAO_PADRAO, numeroPedido } from "@/lib/pedidos";
import { exigirSessao } from "@/lib/sessao";
import { BotaoPagar, CampoComissao } from "./Controles";

export const metadata: Metadata = { title: "Comissões" };

export default function ComissoesPage() {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Comissoes />
    </Suspense>
  );
}

type Pagamento = { id: string; valor: number; pago_em: string; observacao: string | null; revendedor: string; pedidos: number };

async function Comissoes() {
  const { user } = await exigirSessao();
  return ehEquipe(user.role) ? <VisaoEquipe /> : <VisaoRevendedor userId={user.id} />;
}

async function pagamentos(userId: string | null) {
  const { rows } = await pool.query<Pagamento>(
    `select pg.id, pg.valor, to_char(pg.pago_em, 'DD/MM/YYYY') as pago_em, pg.observacao, u.name as revendedor,
            (select count(*)::int from pedido p where p.pagamento_id = pg.id) as pedidos
       from comissao_pagamento pg join "user" u on u.id = pg.revendedor_id
      where ($1::text is null or pg.revendedor_id = $1)
      order by pg.pago_em desc, pg.created_at desc
      limit 100`,
    [userId],
  );
  return rows;
}

function TabelaPagamentos({ linhas, comNome }: { linhas: Pagamento[]; comNome: boolean }) {
  if (!linhas.length) return <p className="pn-vazio">Nenhum pagamento registrado ainda.</p>;
  return (
    <div className="pn-rolar">
      <table className="pn-tabela">
        <thead>
          <tr>
            <th>Data</th>
            {comNome && <th>Revendedor(a)</th>}
            <th>Observação</th>
            <th className="num">Pedidos</th>
            <th className="num">Valor</th>
          </tr>
        </thead>
        <tbody>
          {linhas.map((p) => (
            <tr key={p.id}>
              <td>{p.pago_em}</td>
              {comNome && <td>{p.revendedor}</td>}
              <td>{p.observacao ?? "—"}</td>
              <td className="num">{p.pedidos}</td>
              <td className="num">{reais(p.valor)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

async function VisaoRevendedor({ userId }: { userId: string }) {
  const [resumo, aReceber, conf, hist] = await Promise.all([
    pool.query<{ caminho: number; receber: number; recebido: number }>(
      `select
         coalesce(sum(comissao) filter (where status in ('recebido','em_producao','pronto')), 0)::int as caminho,
         coalesce(sum(comissao) filter (where status = 'entregue' and pagamento_id is null), 0)::int as receber,
         coalesce(sum(comissao) filter (where pagamento_id is not null), 0)::int as recebido
       from pedido where revendedor_id = $1`,
      [userId],
    ),
    pool.query<{ id: string; numero: string; cliente_nome: string; comissao: number; entregue: string }>(
      `select id, numero, cliente_nome, comissao, to_char(entregue_em at time zone 'America/Sao_Paulo', 'DD/MM') as entregue
         from pedido where revendedor_id = $1 and status = 'entregue' and pagamento_id is null
        order by entregue_em`,
      [userId],
    ),
    pool.query<{ comissao_pct: string }>(`select comissao_pct from revendedor where user_id = $1`, [userId]),
    pagamentos(userId),
  ]);
  const r = resumo.rows[0];
  const pct = conf.rows[0] ? Number(conf.rows[0].comissao_pct) : COMISSAO_PADRAO;

  return (
    <>
      <div className="pn-cabeca">
        <h1>Minhas comissões</h1>
        <p>
          Você ganha {pct.toLocaleString("pt-BR")}% de cada pedido. A comissão fica a receber quando o pedido é
          entregue, e a equipe paga uma vez por mês.
        </p>
      </div>
      <div className="pn-grid">
        <div className="pn-card">
          <div className="pn-num">{reais(r.caminho)}</div>
          <div className="pn-rotulo">a caminho (pedidos em produção)</div>
        </div>
        <div className="pn-card">
          <div className="pn-num" style={{ color: "var(--orange-text)" }}>{reais(r.receber)}</div>
          <div className="pn-rotulo">a receber</div>
        </div>
        <div className="pn-card">
          <div className="pn-num">{reais(r.recebido)}</div>
          <div className="pn-rotulo">já recebido</div>
        </div>
      </div>

      {aReceber.rows.length > 0 && (
        <section className="pn-card" style={{ display: "grid", gap: 10 }}>
          <h2>A receber</h2>
          <div className="pn-rolar">
            <table className="pn-tabela">
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Cliente</th>
                  <th>Entregue</th>
                  <th className="num">Comissão</th>
                </tr>
              </thead>
              <tbody>
                {aReceber.rows.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/painel/pedidos/${p.id}`}>{numeroPedido(p.numero)}</Link>
                    </td>
                    <td>{p.cliente_nome}</td>
                    <td>{p.entregue}</td>
                    <td className="num">{reais(p.comissao)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="pn-card" style={{ display: "grid", gap: 10 }}>
        <h2>Pagamentos recebidos</h2>
        <TabelaPagamentos linhas={hist} comNome={false} />
      </section>
    </>
  );
}

async function VisaoEquipe() {
  const [lista, hist] = await Promise.all([
    pool.query<{ id: string; nome: string; pct: string | null; caminho: number; receber: number; pago: number }>(
      `select u.id, u.name as nome, r.comissao_pct as pct,
              coalesce(sum(p.comissao) filter (where p.status in ('recebido','em_producao','pronto')), 0)::int as caminho,
              coalesce(sum(p.comissao) filter (where p.status = 'entregue' and p.pagamento_id is null), 0)::int as receber,
              coalesce(sum(p.comissao) filter (where p.pagamento_id is not null), 0)::int as pago
         from "user" u
         left join revendedor r on r.user_id = u.id
         left join pedido p on p.revendedor_id = u.id
        where u.role = 'revendedor'
        group by u.id, u.name, r.comissao_pct
        order by receber desc, u.name`,
    ),
    pagamentos(null),
  ]);
  const totalReceber = lista.rows.reduce((s, r) => s + r.receber, 0);

  return (
    <>
      <div className="pn-cabeca">
        <h1>Comissões</h1>
        <p>
          A comissão fica a receber quando o pedido é marcado como entregue. &quot;Registrar pagamento&quot; quita tudo
          que está a receber daquele(a) revendedor(a). Mudar a % vale para pedidos novos.
        </p>
      </div>
      <div className="pn-grid">
        <div className="pn-card">
          <div className="pn-num" style={{ color: "var(--orange-text)" }}>{reais(totalReceber)}</div>
          <div className="pn-rotulo">a pagar no total</div>
        </div>
      </div>

      <section className="pn-card" style={{ display: "grid", gap: 10 }}>
        <h2>Por revendedor(a)</h2>
        {lista.rows.length === 0 ? (
          <p className="pn-vazio">Nenhum(a) revendedor(a) com acesso ainda.</p>
        ) : (
          <div className="pn-rolar">
            <table className="pn-tabela">
              <thead>
                <tr>
                  <th>Revendedor(a)</th>
                  <th>Comissão</th>
                  <th className="num">A caminho</th>
                  <th className="num">A receber</th>
                  <th className="num">Já pago</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {lista.rows.map((r) => (
                  <tr key={r.id}>
                    <td>{r.nome}</td>
                    <td>
                      <CampoComissao userId={r.id} pct={r.pct ? Number(r.pct) : COMISSAO_PADRAO} />
                    </td>
                    <td className="num">{reais(r.caminho)}</td>
                    <td className="num">
                      <strong>{reais(r.receber)}</strong>
                    </td>
                    <td className="num">{reais(r.pago)}</td>
                    <td className="num">
                      <BotaoPagar userId={r.id} nome={r.nome} valor={r.receber} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="pn-card" style={{ display: "grid", gap: 10 }}>
        <h2>Pagamentos registrados</h2>
        <TabelaPagamentos linhas={hist} comNome />
      </section>
    </>
  );
}
