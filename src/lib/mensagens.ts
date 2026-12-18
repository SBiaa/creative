export const TIPOS_CONVERSA = {
  duvida: "Dúvida",
  sugestao: "Sugestão",
  ideia: "Ideia de produto",
} as const;

export type TipoConversa = keyof typeof TIPOS_CONVERSA;

export const ROTULO_CONVERSA = {
  aberta: "Aguardando resposta",
  respondida: "Respondida",
  fechada: "Encerrada",
} as const;
