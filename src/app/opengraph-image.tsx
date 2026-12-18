import { imagemOg, tamanhoOg } from "@/lib/og";

export const alt = "!Creative studio: caneca com arte exclusiva de um gato emburrado e a frase “Bom dia pra quem?”";
export const size = tamanhoOg;
export const contentType = "image/png";

export default function Image() {
  return imagemOg({
    titulo: "Presente criativo,",
    destaque: "exclusivo, só aqui.",
    linha: "Canecas, almofadas, chaveiros e kits com arte que ninguém mais tem.",
  });
}
