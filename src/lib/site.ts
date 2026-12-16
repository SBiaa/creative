// Conteúdo editável do site. Itens entre [colchetes] ainda são placeholders
// do layout inicial e precisam ser preenchidos antes de publicar.
export const site = {
  name: "!Creative studio",
  commission: "[X%]",
  commissionRules: "[REGRAS DA COMISSÃO]",
  exampleSale: "[R$ 500]",
  exampleEarn: "[R$ X]",
  whatsappNumber: "5511934070411",
  phoneLabel: "(11) 93407-0411",
  instagramHandle: "s7.creative",
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
