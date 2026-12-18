import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { exigirEquipe } from "@/lib/sessao";
import { Acoes } from "./Acoes";

export const metadata: Metadata = { title: "Cadastros" };

const FILTROS = [
  ["novo", "Novos"],
  ["contatado", "Em conversa"],
  ["aprovado", "Com acesso"],
  ["recusado", "Recusados"],
  ["todos", "Todos"],
] as const;

const ROTULO_STATUS: Record<string, string> = {
  novo: "novo",
  contatado: "em conversa",
  aprovado: "com acesso",
  recusado: "recusado",
};

type Cadastro = {
  id: string;
  nome: string;
  whatsapp: string;
  cidade: string;
  email: string | null;
  origem: string;
  status: string;
  user_id: string | null;
  created_at: Date;
};

export default function CadastrosPage({ searchParams }: PageProps<"/painel/cadastros">) {
  return (
    <>
      <div className="pn-cabeca">
        <h1>Cadastros de revendedores</h1>
        <p>Quem preencheu o formulário do site. Chame no WhatsApp, e quando fechar, aprove para criar o acesso ao painel.</p>
      </div>
      <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
        <Lista searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Lista({ searchParams }: { searchParams: PageProps<"/painel/cadastros">["searchParams"] }) {
  await exigirEquipe();
  const { status: s } = await searchParams;
  const filtro = typeof s === "string" && FILTROS.some(([v]) => v === s) ? s : "novo";

  const [contagem, lista] = await Promise.all([
    pool.query<{ status: string; total: number }>(
      `select status, count(*)::int as total from cadastro_revenda group by status`,
    ),
    pool.query<Cadastro>(
      `select id, nome, whatsapp, cidade, email, origem, status, user_id, created_at
         from cadastro_revenda
        where ($1 = 'todos' or status = $1)
        order by created_at desc
        limit 200`,
      [filtro],
    ),
  ]);
  const total = (v: string) =>
    v === "todos"
      ? contagem.rows.reduce((n, r) => n + r.total, 0)
      : (contagem.rows.find((r) => r.status === v)?.total ?? 0);

  const data = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  });

  return (
    <>
      <nav className="pn-filtros" aria-label="Filtrar por situação">
        {FILTROS.map(([valor, rotulo]) => (
          <Link
            key={valor}
            href={`/painel/cadastros?status=${valor}`}
            aria-current={valor === filtro ? "page" : undefined}
          >
            {rotulo} <small>{total(valor)}</small>
          </Link>
        ))}
      </nav>

      {lista.rows.length === 0 ? (
        <p className="pn-card pn-vazio">Nenhum cadastro aqui por enquanto.</p>
      ) : (
        <ul className="pn-lista">
          {lista.rows.map((c) => (
            <li key={c.id} className="pn-card pn-item">
              <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
                <div className="pn-item__nome">
                  {c.nome} <span className={`pn-status pn-status--${c.status}`}>{ROTULO_STATUS[c.status]}</span>
                </div>
                <div className="pn-item__info">
                  <span>{c.cidade}</span>
                  <span>{c.whatsapp}</span>
                  {c.email && <span>{c.email}</span>}
                  <span>
                    {data.format(c.created_at)} · {c.origem === "home" ? "página inicial" : "/revenda"}
                  </span>
                </div>
              </div>
              <Acoes
                id={c.id}
                nome={c.nome}
                whatsapp={c.whatsapp}
                email={c.email}
                status={c.status}
                temAcesso={Boolean(c.user_id)}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
