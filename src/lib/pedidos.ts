export const STATUS_PEDIDO = ["recebido", "em_producao", "pronto", "entregue", "cancelado"] as const;
export type StatusPedido = (typeof STATUS_PEDIDO)[number];

export const ROTULO_PEDIDO: Record<StatusPedido, string> = {
  recebido: "Recebido",
  em_producao: "Em produção",
  pronto: "Pronto",
  entregue: "Entregue",
  cancelado: "Cancelado",
};

// Próximo passo de cada status (o que a equipe faz a seguir).
export const PROXIMO: Partial<Record<StatusPedido, { status: StatusPedido; acao: string }>> = {
  recebido: { status: "em_producao", acao: "Iniciar produção" },
  em_producao: { status: "pronto", acao: "Marcar como pronto" },
  pronto: { status: "entregue", acao: "Marcar como entregue" },
};

export function numeroPedido(n: number | string) {
  return `#${String(n).padStart(4, "0")}`;
}

export const COMISSAO_PADRAO = 20;
