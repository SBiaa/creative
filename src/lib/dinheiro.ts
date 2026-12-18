// Valores guardados em centavos.
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function reais(centavos: number) {
  return brl.format(centavos / 100);
}

// "39,90", "39.90", "R$ 1.234,50" → centavos. Devolve null se não der.
export function paraCentavos(texto: string): number | null {
  const limpo = texto.replace(/[^\d,.-]/g, "");
  if (!limpo) return null;
  const normal = limpo.includes(",") ? limpo.replace(/\./g, "").replace(",", ".") : limpo;
  const n = Number(normal);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100);
}

export function comissaoDe(total: number, pct: number) {
  return Math.round((total * pct) / 100);
}
