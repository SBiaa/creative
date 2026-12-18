import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { ROTULO_CONVERSA, TIPOS_CONVERSA, type TipoConversa } from "@/lib/mensagens";
import { ehEquipe } from "@/lib/papeis";
import { exigirSessao } from "@/lib/sessao";

export const metadata: Metadata = { title: "Mensagens" };

const FILTROS = [
  ["", "Abertas"],
  ["respondida", "Respondidas"],
  ["fechada", "Encerradas"],
  ["todas", "Todas"],
] as const;

type Linha = {
  id: string;
  tipo: TipoConversa;
  assunto: string;
  status: keyof typeof ROTULO_CONVERSA;
  updated_at: Date;
  revendedor: string;
  mensagens: number;
  nova: boolean;
};

export default function MensagensPage({ searchParams }: PageProps<"/painel/mensagens">) {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Lista searchParams={searchParams} />
    </Suspense>
  );
}

async function Lista({ searchParams }: { searchParams: PageProps<"/painel/mensagens">["searchParams"] }) {
  const { user } = await exigirSessao();
  const equipe = ehEquipe(user.role);
  const sp = await searchParams;
  const filtro = typeof sp.status === "string" ? sp.status : "";
  const data = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });

  const onde: string[] = [];
  const params: unknown[] = [user.id];
  if (!equipe) onde.push("c.revendedor_id = $1");
  if (equipe) {
    if (filtro === "") onde.push("c.status = 'aberta'");
    else if (filtro !== "todas") {
      params.push(filtro);
      onde.push(`c.status = $${params.length}`);
    }
  }
  const { rows } = await pool.query<Linha>(
    `select c.id, c.tipo, c.assunto, c.status, c.updated_at, u.name as revendedor,
            (select count(*)::int from conversa_mensagem m where m.conversa_id = c.id) as mensagens,
            c.updated_at > coalesce((select lido_em from leitura where user_id = $1 and chave = 'conversa:' || c.id), '-infinity') as nova
       from conversa c join "user" u on u.id = c.revendedor_id
       ${onde.length ? "where " + onde.join(" and ") : ""}
       order by c.updated_at desc limit 200`,
    params,
  );

  return (
    <>
      <div className="pn-acoes-topo">
        <div className="pn-cabeca">
          <h1>{equipe ? "Mensagens" : "Dúvidas e ideias"}</h1>
          <p>{equipe ? "Dúvidas, sugestões e ideias de produto dos revendedores." : "Mande perguntas, sugestões e ideias de produto para a equipe."}</p>
        </div>
        {!equipe && (
          <Link href="/painel/mensagens/nova" className="pn-btn pn-btn--laranja">
            + Nova mensagem
          </Link>
        )}
      </div>

      {equipe && (
        <nav className="pn-filtros" aria-label="Filtrar mensagens">
          {FILTROS.map(([valor, rotulo]) => (
            <Link key={valor} href={valor ? `/painel/mensagens?status=${valor}` : "/painel/mensagens"} aria-current={filtro === valor ? "page" : undefined}>
              {rotulo}
            </Link>
          ))}
        </nav>
      )}

      {!rows.length ? (
        <p className="pn-card pn-vazio">
          {equipe ? "Nenhuma mensagem aqui." : "Você ainda não mandou nenhuma mensagem. Qualquer dúvida ou ideia, é só mandar!"}
        </p>
      ) : (
        <ul className="pn-lista">
          {rows.map((c) => (
            <li key={c.id}>
              <Link href={`/painel/mensagens/${c.id}`} className="pn-card pn-conversa">
                <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
                  <span className="pn-item__nome">{c.assunto}</span>
                  <span className="pn-item__info">
                    <span>{TIPOS_CONVERSA[c.tipo]}</span>
                    {equipe && <span>{c.revendedor}</span>}
                    <span>
                      {c.mensagens} {c.mensagens === 1 ? "mensagem" : "mensagens"}
                    </span>
                    <span>{data.format(c.updated_at)}</span>
                  </span>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                  {!equipe && c.nova && c.status === "respondida" && <span className="pn-selo pn-selo--novo">resposta nova</span>}
                  <span className={`pn-status pn-status--c-${c.status}`}>{ROTULO_CONVERSA[c.status]}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
