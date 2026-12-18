"use client";

import { upload } from "@vercel/blob/client";
import { urlImagem } from "./blog-imagem";

export const MAX_IMAGEM = 4 * 1024 * 1024;

export function nomeSeguro(nome: string) {
  return nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .slice(-120);
}

// Envia uma imagem do blog direto do navegador para o Blob e devolve o
// endereço público dela (servido por /blog/imagem/…).
export async function enviarImagemBlog(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Escolha uma imagem (JPG, PNG, WebP ou GIF).");
  if (file.size > MAX_IMAGEM) throw new Error("Imagem grande demais: o máximo é 4 MB.");
  const pathname = `blog/${crypto.randomUUID()}/${nomeSeguro(file.name)}`;
  await upload(pathname, file, { access: "private", handleUploadUrl: "/api/arquivos/upload", contentType: file.type });
  return urlImagem(pathname);
}
