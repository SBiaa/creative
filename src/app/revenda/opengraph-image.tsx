import { imagemOg, tamanhoOg } from "@/lib/og";

export const alt = "Seja revendedor(a) !Creative: caneca com arte exclusiva de um gato emburrado";
export const size = tamanhoOg;
export const contentType = "image/png";

export default function Image() {
  return imagemOg({
    titulo: "Seja revendedor(a)",
    destaque: "!Creative",
    linha: "Catálogo novo todo mês, sem estoque, tudo pelo WhatsApp. 20% em cada pedido.",
  });
}
