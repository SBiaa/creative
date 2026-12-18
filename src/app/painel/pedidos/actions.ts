"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { avisarNovoPedido, avisarStatusPedido } from "@/lib/avisos-email";
import { pool } from "@/lib/db";
import { comissaoDe } from "@/lib/dinheiro";
import { ehEquipe } from "@/lib/papeis";
import { COMISSAO_PADRAO, STATUS_PEDIDO, type StatusPedido } from "@/lib/pedidos";
import { exigirSessao } from "@/lib/sessao";

export type ResultadoPedido = { erro?: string };

type ItemPedido = { produtoId: string; quantidade: number };

export async function criarPedido(_: ResultadoPedido, data: FormData): Promise<ResultadoPedido> {
  const { user } = await exigirSessao();
  if (ehEquipe(user.role)) return { erro: "Pedidos são registrados pelos revendedores." };

  const clienteNome = String(data.get("cliente_nome") ?? "").trim().slice(0, 120);
  const clienteContato = String(data.get("cliente_contato") ?? "").trim().slice(0, 60);
  const observacoes = String(data.get("observacoes") ?? "").trim().slice(0, 2000);
  let itens: ItemPedido[];
  try {
    itens = JSON.parse(String(data.get("itens") ?? "[]"));
  } catch {
    return { erro: "Não deu para ler os itens. Recarregue a página." };
  }
  itens = itens.filter((i) => i && typeof i.produtoId === "string" && Number.isInteger(i.quantidade));
  if (!clienteNome) return { erro: "Coloque o nome do cliente." };
  if (!itens.length) return { erro: "Adicione pelo menos um item." };
  if (itens.length > 50 || itens.some((i) => i.quantidade < 1 || i.quantidade > 999)) {
    return { erro: "Confira as quantidades (de 1 a 999)." };
  }

  // Preço vem sempre do banco, nunca do navegador.
  const ids = [...new Set(itens.map((i) => i.produtoId))];
  const { rows: produtos } = await pool.query<{ id: string; categoria: string; nome: string; preco: number }>(
    `select id, categoria, nome, preco from produto where id = any($1::uuid[]) and ativo and preco > 0`,
    [ids],
  );
  if (produtos.length !== ids.length) {
    return { erro: "Algum produto saiu do catálogo. Recarregue a página e monte de novo." };
  }
  const porId = new Map(produtos.map((p) => [p.id, p]));
  const linhas = itens.map((i) => {
    const p = porId.get(i.produtoId)!;
    return { ...i, descricao: `${p.categoria} · ${p.nome}`, preco: p.preco };
  });
  const total = linhas.reduce((s, l) => s + l.preco * l.quantidade, 0);

  const { rows: conf } = await pool.query<{ comissao_pct: string }>(
    `select comissao_pct from revendedor where user_id = $1`,
    [user.id],
  );
  const pct = conf[0] ? Number(conf[0].comissao_pct) : COMISSAO_PADRAO;

  const client = await pool.connect();
  let pedidoId: string;
  try {
    await client.query("begin");
    const { rows } = await client.query<{ id: string }>(
      `insert into pedido (revendedor_id, cliente_nome, cliente_contato, observacoes, total, comissao_pct, comissao)
       values ($1, $2, nullif($3, ''), nullif($4, ''), $5, $6, $7) returning id`,
      [user.id, clienteNome, clienteContato, observacoes, total, pct, comissaoDe(total, pct)],
    );
    pedidoId = rows[0].id;
    for (const l of linhas) {
      await client.query(
        `insert into pedido_item (pedido_id, produto_id, descricao, preco, quantidade) values ($1, $2, $3, $4, $5)`,
        [pedidoId, l.produtoId, l.descricao, l.preco, l.quantidade],
      );
    }
    await client.query("commit");
  } catch (e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
  avisarNovoPedido({ id: pedidoId, revendedor: user.name, cliente: clienteNome, total });
  revalidatePath("/painel", "layout");
  redirect(`/painel/pedidos/${pedidoId}?novo=1`);
}

// Equipe avança o status; revendedor(a) só cancela o próprio pedido enquanto
// ainda está "recebido". Pedido com comissão já paga não muda mais.
export async function mudarStatusPedido(id: string, status: string) {
  const { user } = await exigirSessao();
  if (!STATUS_PEDIDO.includes(status as StatusPedido)) return;
  const equipe = ehEquipe(user.role);
  if (!equipe && status !== "cancelado") return;

  const r = await pool.query(
    `update pedido
        set status = $2,
            entregue_em = case when $2 = 'entregue' then now() else null end,
            updated_at = now()
      where id = $1
        and pagamento_id is null
        and status <> $2
        and ($3 or (revendedor_id = $4 and status = 'recebido'))`,
    [id, status, equipe, user.id],
  );
  if (r.rowCount && equipe) avisarStatusPedido(id, status as StatusPedido);
  revalidatePath("/painel", "layout");
}
