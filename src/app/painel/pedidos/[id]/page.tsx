import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { reais } from "@/lib/dinheiro";
import { ehEquipe } from "@/lib/papeis";
import { numeroPedido, PROXIMO, ROTULO_PEDIDO, type StatusPedido } from "@/lib/pedidos";
import { exigirSessao } from "@/lib/sessao";
import { linkWhatsPara } from "@/lib/whats";
import { MudarStatus } from "./MudarStatus";

export const metadata: Metadata = { title: "Pedido" };

type Pedido = {
  id: string;
  numero: string;
  revendedor_id: string;
  revendedor: string;
  revendedor_whats: string | null;
  cliente_nome: string;
  cliente_contato: string | null;
  observacoes: string | null;
  status: StatusPedido;
  total: number;
  comissao_pct: string;
  comissao: number;
  created_at: Date;
  entregue_em: Date | null;
  pago_em: string | null;
};

const ETAPAS: StatusPedido[] = ["recebido", "em_producao", "pronto", "entregue"];
const UUID = /^[0-9a-f-]{36}$/i;

export default function PedidoPage({ params, searchParams }: PageProps<"/painel/pedidos/[id]">) {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Detalhe params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Detalhe({ params, searchParams }: PageProps<"/painel/pedidos/[id]">) {
  const { user } = await exigirSessao();
  const equipe = ehEquipe(user.role);
  const { id } = await params;
  const { novo } = await searchParams;
  if (!UUID.test(id)) notFound();

  const { rows } = await pool.query<Pedido>(
    `select p.*, u.name as revendedor,
            (select c.whatsapp from cadastro_revenda c where c.user_id = p.revendedor_id
              order by c.created_at desc limit 1) as revendedor_whats,
            to_char(pg.pago_em, 'DD/MM/YYYY') as pago_em
       from pedido p
       join "user" u on u.id = p.revendedor_id
       left join comissao_pagamento pg on pg.id = p.pagamento_id
      where p.id = $1 and ($2 or p.revendedor_id = $3)`,
    [id, equipe, user.id],
  );
  const p = rows[0];
  if (!p) notFound();
  const { rows: itens } = await pool.query<{ id: string; descricao: string; preco: number; quantidade: number }>(
    `select id, descricao, preco, quantidade from pedido_item where pedido_id = $1 order by descricao`,
    [id],
  );

  const data = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  });
  const etapaAtual = ETAPAS.indexOf(p.status);
  const proximo = PROXIMO[p.status];
  const pago = Boolean(p.pago_em);
  const situacaoComissao =
    p.status === "cancelado" ? "sem comissão (cancelado)" : pago ? `paga em ${p.pago_em}` : p.status === "entregue" ? "a receber" : "a caminho (entra quando o pedido for entregue)";

  return (
    <>
      <div className="pn-cabeca">
        <Link href="/painel/pedidos" className="pn-rotulo">
          ← Pedidos
        </Link>
        <h1>
          Pedido {numeroPedido(p.numero)}{" "}
          <span className={`pn-status pn-status--${p.status}`} style={{ verticalAlign: "middle" }}>
            {ROTULO_PEDIDO[p.status]}
          </span>
        </h1>
        <p>Feito em {data.format(p.created_at)}{equipe ? ` por ${p.revendedor}` : ""}.</p>
      </div>

      {novo && (
        <p role="status" className="pn-aviso pn-aviso--ok">
          Pedido enviado! A equipe vai confirmar com você pelo WhatsApp.
        </p>
      )}

      {p.status !== "cancelado" && (
        <ol className="pn-linha-tempo" aria-label="Andamento">
          {ETAPAS.map((e, i) => (
            <li key={e} data-feito={i <= etapaAtual ? "" : undefined} aria-current={i === etapaAtual ? "step" : undefined}>
              {ROTULO_PEDIDO[e]}
            </li>
          ))}
        </ol>
      )}

      {!pago && (equipe || p.status === "recebido") && p.status !== "cancelado" && (
        <div className="pn-item__acoes" style={{ justifyContent: "flex-start" }}>
          {equipe && proximo && (
            <MudarStatus
              id={p.id}
              status={proximo.status}
              rotulo={proximo.acao}
              confirmar={
                proximo.status === "entregue"
                  ? "Marcar como entregue? A comissão deste pedido passa a contar para o pagamento do mês."
                  : undefined
              }
            />
          )}
          <MudarStatus
            id={p.id}
            status="cancelado"
            rotulo="Cancelar pedido"
            perigo
            confirmar="Cancelar este pedido? A comissão dele deixa de contar."
          />
          {equipe && p.revendedor_whats && (
            <a
              className="pn-btn pn-btn--whats"
              href={linkWhatsPara(p.revendedor_whats, `Oi! Sobre o pedido ${numeroPedido(p.numero)} (${p.cliente_nome}):`)}
              target="_blank"
              rel="noreferrer"
            >
              Falar com {p.revendedor.split(" ")[0]}
            </a>
          )}
        </div>
      )}
      {equipe && p.status === "cancelado" && !pago && (
        <div>
          <MudarStatus id={p.id} status="recebido" rotulo="Reabrir pedido" perigo />
        </div>
      )}

      <div className="pn-grid">
        <div className="pn-card" style={{ display: "grid", gap: 4 }}>
          <span className="pn-rotulo">Cliente</span>
          <strong>{p.cliente_nome}</strong>
          {p.cliente_contato && <span>{p.cliente_contato}</span>}
        </div>
        <div className="pn-card" style={{ display: "grid", gap: 4 }}>
          <span className="pn-rotulo">Comissão ({Number(p.comissao_pct).toLocaleString("pt-BR")}%)</span>
          <strong style={{ fontSize: 22, color: "var(--orange-text)" }}>{reais(p.comissao)}</strong>
          <span>{situacaoComissao}</span>
        </div>
      </div>

      <div className="pn-card pn-rolar">
        <table className="pn-tabela">
          <thead>
            <tr>
              <th>Item</th>
              <th className="num">Qtd.</th>
              <th className="num">Preço</th>
              <th className="num">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {itens.map((i) => (
              <tr key={i.id}>
                <td>{i.descricao}</td>
                <td className="num">{i.quantidade}</td>
                <td className="num">{reais(i.preco)}</td>
                <td className="num">{reais(i.preco * i.quantidade)}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={3} className="num">
                <strong>Total</strong>
              </td>
              <td className="num">
                <strong>{reais(p.total)}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {p.observacoes && (
        <div className="pn-card" style={{ display: "grid", gap: 6 }}>
          <span className="pn-rotulo">Arte e personalização</span>
          <p style={{ whiteSpace: "pre-wrap" }}>{p.observacoes}</p>
        </div>
      )}
    </>
  );
}
