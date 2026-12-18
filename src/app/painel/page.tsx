import Link from "next/link";
import { Suspense } from "react";
import { pool } from "@/lib/db";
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
  ["Meus pedidos", "Registrar pedidos e acompanhar a produção até a entrega."],
  ["Comissões", "Quanto você ganhou, quanto tem a receber e o que já foi pago."],
  ["Arquivos", "Catálogo do mês e artes prontas para postar."],
  ["Dúvidas e ideias", "Mande perguntas, sugestões e ideias de produto."],
] as const;

const EM_BREVE_EQUIPE = [
  ["Pedidos", "Pedidos dos revendedores, com status de produção."],
  ["Arquivos e avisos", "Catálogo, kit de divulgação e mural para todos."],
  ["Caixa de mensagens", "Dúvidas, sugestões e ideias que chegarem."],
  ["Blog", "Posts públicos e posts só para revendedores."],
] as const;

async function Inicio() {
  const { user } = await exigirSessao();
  const primeiroNome = user.name.split(" ")[0];

  if (!ehEquipe(user.role)) {
    return (
      <>
        <div className="pn-cabeca">
          <h1>Oi, {primeiroNome}!</h1>
          <p>Que bom ter você revendendo com a gente. Seu painel vai ganhar estas áreas nas próximas semanas:</p>
        </div>
        <EmBreve itens={EM_BREVE_REVENDEDOR} />
      </>
    );
  }

  const { rows } = await pool.query<{ status: string; total: number }>(
    `select status, count(*)::int as total from cadastro_revenda group by status`,
  );
  const total = (s: string) => rows.find((r) => r.status === s)?.total ?? 0;

  return (
    <>
      <div className="pn-cabeca">
        <h1>Oi, {primeiroNome}!</h1>
        <p>Resumo dos cadastros de revendedores.</p>
      </div>
      <div className="pn-grid">
        <Link href="/painel/cadastros?status=novo" className="pn-card" style={{ textDecoration: "none" }}>
          <div className="pn-num">{total("novo")}</div>
          <div className="pn-rotulo">cadastros novos</div>
        </Link>
        <Link href="/painel/cadastros?status=contatado" className="pn-card" style={{ textDecoration: "none" }}>
          <div className="pn-num">{total("contatado")}</div>
          <div className="pn-rotulo">em conversa</div>
        </Link>
        <Link href="/painel/cadastros?status=aprovado" className="pn-card" style={{ textDecoration: "none" }}>
          <div className="pn-num">{total("aprovado")}</div>
          <div className="pn-rotulo">revendedores com acesso</div>
        </Link>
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
