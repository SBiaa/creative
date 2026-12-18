import type { Metadata } from "next";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { ehEquipe } from "@/lib/papeis";
import { exigirSessao } from "@/lib/sessao";
import { ApagarArquivo } from "./ApagarArquivo";
import { EnviarArquivo } from "./EnviarArquivo";

export const metadata: Metadata = { title: "Arquivos" };

const SECOES = [
  ["catalogo", "Catálogo do mês", "Para mandar para os seus clientes."],
  ["divulgacao", "Kit de divulgação", "Artes prontas para status, stories e grupos."],
  ["outros", "Outros", "Materiais de apoio."],
] as const;

type Arquivo = {
  id: string;
  titulo: string;
  descricao: string | null;
  categoria: string;
  nome_arquivo: string;
  tamanho: string;
  created_at: Date;
};

function tamanho(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`;
}

export default function ArquivosPage() {
  return (
    <>
      <div className="pn-cabeca">
        <h1>Arquivos</h1>
        <p>Catálogo do mês e artes prontas para divulgar.</p>
      </div>
      <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
        <Lista />
      </Suspense>
    </>
  );
}

async function Lista() {
  const { user } = await exigirSessao();
  const equipe = ehEquipe(user.role);
  const { rows } = await pool.query<Arquivo>(
    `select id, titulo, descricao, categoria, nome_arquivo, tamanho, created_at from arquivo order by created_at desc`,
  );
  const data = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "America/Sao_Paulo" });

  return (
    <>
      {equipe && <EnviarArquivo />}
      {!rows.length && !equipe && <p className="pn-card pn-vazio">Nenhum arquivo por aqui ainda. Logo chega o catálogo do mês!</p>}
      {SECOES.map(([cat, titulo, sub]) => {
        const lista = rows.filter((a) => a.categoria === cat);
        if (!lista.length) return null;
        return (
          <section key={cat} className="pn-card" style={{ display: "grid", gap: 12 }}>
            <div>
              <h2>{titulo}</h2>
              <p className="pn-rotulo" style={{ textTransform: "none", letterSpacing: 0 }}>{sub}</p>
            </div>
            <ul className="pn-lista">
              {lista.map((a) => (
                <li key={a.id} className="pn-item" style={{ borderTop: "1px solid var(--pn-line)", paddingTop: 12 }}>
                  <div style={{ display: "grid", gap: 2, minWidth: 0 }}>
                    <span className="pn-item__nome">{a.titulo}</span>
                    {a.descricao && <span>{a.descricao}</span>}
                    <span className="pn-item__info">
                      <span>{a.nome_arquivo}</span>
                      <span>{tamanho(Number(a.tamanho))}</span>
                      <span>{data.format(a.created_at)}</span>
                    </span>
                  </div>
                  <div className="pn-item__acoes">
                    <a className="pn-btn" href={`/painel/arquivos/${a.id}/baixar`} target="_blank" rel="noreferrer">
                      Baixar
                    </a>
                    {equipe && <ApagarArquivo id={a.id} titulo={a.titulo} />}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
