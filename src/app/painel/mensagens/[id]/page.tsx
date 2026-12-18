import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { pool } from "@/lib/db";
import { marcarLido } from "@/lib/leitura";
import { ROTULO_CONVERSA, TIPOS_CONVERSA, type TipoConversa } from "@/lib/mensagens";
import { ehEquipe } from "@/lib/papeis";
import { exigirSessao } from "@/lib/sessao";
import { linkWhatsPara } from "@/lib/whats";
import { FormResposta } from "../FormMensagem";
import { Encerrar } from "./Encerrar";

export const metadata: Metadata = { title: "Mensagem" };

const UUID = /^[0-9a-f-]{36}$/i;

export default function ConversaPage({ params }: PageProps<"/painel/mensagens/[id]">) {
  return (
    <Suspense fallback={<p className="pn-vazio">Carregando…</p>}>
      <Conversa params={params} />
    </Suspense>
  );
}

async function Conversa({ params }: { params: PageProps<"/painel/mensagens/[id]">["params"] }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const { user } = await exigirSessao();
  const equipe = ehEquipe(user.role);

  const { rows } = await pool.query<{
    tipo: TipoConversa;
    assunto: string;
    status: keyof typeof ROTULO_CONVERSA;
    revendedor_id: string;
    revendedor: string;
    whatsapp: string | null;
  }>(
    `select c.tipo, c.assunto, c.status, c.revendedor_id, u.name as revendedor,
            (select whatsapp from cadastro_revenda where user_id = c.revendedor_id order by created_at desc limit 1) as whatsapp
       from conversa c join "user" u on u.id = c.revendedor_id where c.id = $1`,
    [id],
  );
  const c = rows[0];
  if (!c || (!equipe && c.revendedor_id !== user.id)) notFound();

  const { rows: msgs } = await pool.query<{ id: string; texto: string; da_equipe: boolean; autor: string | null; created_at: Date }>(
    `select m.id, m.texto, m.da_equipe, u.name as autor, m.created_at
       from conversa_mensagem m left join "user" u on u.id = m.autor_id
      where m.conversa_id = $1 order by m.created_at`,
    [id],
  );
  await marcarLido(user.id, `conversa:${id}`);
  const data = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });

  return (
    <>
      <div className="pn-acoes-topo">
        <div className="pn-cabeca">
          <Link href="/painel/mensagens" className="pn-rotulo">
            ← Mensagens
          </Link>
          <h1 style={{ overflowWrap: "anywhere" }}>{c.assunto}</h1>
          <p>
            {TIPOS_CONVERSA[c.tipo]}
            {equipe && <> · {c.revendedor}</>} ·{" "}
            <span className={`pn-status pn-status--c-${c.status}`}>{ROTULO_CONVERSA[c.status]}</span>
          </p>
        </div>
        {equipe && (
          <div className="pn-item__acoes">
            {c.whatsapp && (
              <a className="pn-btn pn-btn--whats" href={linkWhatsPara(c.whatsapp, `Oi, ${c.revendedor.split(" ")[0]}! Sobre a sua mensagem "${c.assunto}"…`)} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
            <Encerrar id={id} fechada={c.status === "fechada"} />
          </div>
        )}
      </div>

      <ol className="pn-chat">
        {msgs.map((m) => (
          <li key={m.id} className={m.da_equipe ? "pn-msg pn-msg--equipe" : "pn-msg"}>
            <div className="pn-msg__quem">
              {m.da_equipe ? `${m.autor ?? "Equipe"} · equipe !Creative` : (m.autor ?? "Revendedor")} · {data.format(m.created_at)}
            </div>
            <p className="pn-texto">{m.texto}</p>
          </li>
        ))}
      </ol>

      {c.status === "fechada" && !equipe ? (
        <p className="pn-card pn-vazio">
          Esta conversa foi encerrada. Precisa de mais alguma coisa? <Link href="/painel/mensagens/nova">Mande uma nova mensagem</Link>.
        </p>
      ) : (
        <FormResposta conversa={id} equipe={equipe} />
      )}
    </>
  );
}
