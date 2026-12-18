import type { ReactNode } from "react";
import { pool } from "@/lib/db";

export type Aviso = { id: string; titulo: string; texto: string; fixado: boolean; created_at: Date; novo: boolean };

export const dataAviso = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", timeZone: "America/Sao_Paulo" });

// Fixados primeiro, depois os mais novos. "novo" = publicado depois da última visita.
export async function buscarAvisos(userId: string, limite = 100) {
  const { rows } = await pool.query<Aviso>(
    `select a.id, a.titulo, a.texto, a.fixado, a.created_at,
            a.created_at > coalesce((select lido_em from leitura where user_id = $1 and chave = 'avisos'), '-infinity') as novo
       from aviso a order by a.fixado desc, a.created_at desc limit $2`,
    [userId, limite],
  );
  return rows;
}

export function CartaoAviso({ a, acoes }: { a: Aviso; acoes?: ReactNode }) {
  return (
    <article className="pn-card pn-item">
      <div style={{ display: "grid", gap: 6, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          {a.fixado && <span className="pn-selo">fixado</span>}
          {a.novo && <span className="pn-selo pn-selo--novo">novo</span>}
          <span className="pn-item__info">{dataAviso.format(a.created_at)}</span>
        </div>
        <h2 style={{ margin: 0 }}>{a.titulo}</h2>
        <p className="pn-texto">{a.texto}</p>
      </div>
      {acoes}
    </article>
  );
}
