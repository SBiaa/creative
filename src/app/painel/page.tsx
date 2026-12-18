import Link from "next/link";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { reais } from "@/lib/dinheiro";
import { ehEquipe } from "@/lib/papeis";
import { exigirSessao } from "@/lib/sessao";

export default function PainelInicio() {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Inicio />
    </Suspense>
  );
}

const EM_BREVE_REVENDEDOR = [
  ["Arquivos", "Catálogo do mês e artes prontas para postar."],
  ["Dúvidas e ideias", "Mande perguntas, sugestões e ideias de produto."],
] as const;

const EM_BREVE_EQUIPE = [
  ["Arquivos e avisos", "Catálogo, kit de divulgação e mural para todos."],
  ["Caixa de mensagens", "Dúvidas, sugestões e ideias que chegarem."],
  ["Blog", "Posts públicos e posts só para revendedores."],
] as const;

function Cartao({ href, valor, rotulo, destaque }: { href: string; valor: string | number; rotulo: string; destaque?: boolean }) {
  return (
    <Link href={href} className="pn-card" style={{ textDecoration: "none" }}>
      <div className="pn-num" style={destaque ? { color: "var(--orange-text)" } : undefined}>
        {valor}
      </div>
      <div className="pn-rotulo">{rotulo}</div>
    </Link>
  );
}

async function Inicio() {
  const { user } = await exigirSessao();
  const primeiroNome = user.name.split(" ")[0];

  if (!ehEquipe(user.role)) {
    const { rows } = await pool.query<{ abertos: number; receber: number }>(
      `select count(*) filter (where status in ('recebido','em_producao','pronto'))::int as abertos,
              coalesce(sum(comissao) filter (where status = 'entregue' and pagamento_id is null), 0)::int as receber
         from pedido where revendedor_id = $1`,
      [user.id],
    );
    return (
      <>
        <div className="pn-acoes-topo">
          <div className="pn-cabeca">
            <h1>Oi, {primeiroNome}!</h1>
            <p>Que bom ter você revendendo com a gente.</p>
          </div>
          <Link href="/painel/pedidos/novo" className="pn-btn pn-btn--laranja">
            + Novo pedido
          </Link>
        </div>
        <div className="pn-grid">
          <Cartao href="/painel/pedidos" valor={rows[0].abertos} rotulo="pedidos em andamento" />
          <Cartao href="/painel/comissoes" valor={reais(rows[0].receber)} rotulo="comissão a receber" destaque />
        </div>
        <h2>Chegando no painel</h2>
        <EmBreve itens={EM_BREVE_REVENDEDOR} />
      </>
    );
  }

  const [cad, ped] = await Promise.all([
    pool.query<{ status: string; total: number }>(
      `select status, count(*)::int as total from cadastro_revenda group by status`,
    ),
    pool.query<{ recebidos: number; producao: number; pagar: number }>(
      `select count(*) filter (where status = 'recebido')::int as recebidos,
              count(*) filter (where status in ('em_producao','pronto'))::int as producao,
              coalesce(sum(comissao) filter (where status = 'entregue' and pagamento_id is null), 0)::int as pagar
         from pedido`,
    ),
  ]);
  const total = (s: string) => cad.rows.find((r) => r.status === s)?.total ?? 0;
  const p = ped.rows[0];

  return (
    <>
      <div className="pn-cabeca">
        <h1>Oi, {primeiroNome}!</h1>
        <p>Resumo do que precisa de atenção.</p>
      </div>
      <div className="pn-grid">
        <Cartao href="/painel/pedidos?status=recebido" valor={p.recebidos} rotulo="pedidos novos" destaque />
        <Cartao href="/painel/pedidos" valor={p.producao} rotulo="em produção ou prontos" />
        <Cartao href="/painel/comissoes" valor={reais(p.pagar)} rotulo="comissões a pagar" />
        <Cartao href="/painel/cadastros?status=novo" valor={total("novo")} rotulo="cadastros novos" />
      </div>
      <h2>Chegando no painel</h2>
      <EmBreve itens={EM_BREVE_EQUIPE} />
    </>
  );
}

function EmBreve({ itens }: { itens: readonly (readonly [string, string])[] }) {
  return (
    <div className="pn-grid">
      {itens.map(([titulo, texto]) => (
        <div key={titulo} className="pn-card pn-breve">
          <span className="pn-selo">em breve</span>
          <strong>{titulo}</strong>
          <span>{texto}</span>
        </div>
      ))}
    </div>
  );
}
