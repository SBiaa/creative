import { pool } from "./db";

// Marca que a pessoa viu algo agora (avisos, uma conversa…).
export async function marcarLido(userId: string, chave: string) {
  await pool.query(
    `insert into leitura (user_id, chave, lido_em) values ($1, $2, now())
     on conflict (user_id, chave) do update set lido_em = now()`,
    [userId, chave],
  );
}

// Contadores do menu: avisos novos e conversas com resposta nova (revendedor)
// ou conversas esperando resposta (equipe).
export async function contadoresMenu(userId: string, equipe: boolean) {
  if (equipe) {
    const { rows } = await pool.query<{ mensagens: number }>(
      `select count(*)::int as mensagens from conversa where status = 'aberta'`,
    );
    return { avisos: 0, mensagens: rows[0].mensagens };
  }
  const { rows } = await pool.query<{ avisos: number; mensagens: number }>(
    `select
       (select count(*)::int from aviso a
         where a.created_at > coalesce((select lido_em from leitura where user_id = $1 and chave = 'avisos'), '-infinity')) as avisos,
       (select count(*)::int from conversa c
         where c.revendedor_id = $1 and c.status = 'respondida'
           and c.updated_at > coalesce((select lido_em from leitura where user_id = $1 and chave = 'conversa:' || c.id), '-infinity')) as mensagens`,
    [userId],
  );
  return rows[0];
}
