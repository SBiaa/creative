import { get } from "@vercel/blob";

const CAMINHO = /^[0-9a-f-]{36}\/[a-zA-Z0-9._-]{1,140}$/;

// Serve as imagens do blog, que ficam no Blob privado. O nome tem um UUID e
// nunca muda, então a resposta pode ficar no cache por um ano.
export async function GET(_: Request, { params }: RouteContext<"/blog/imagem/[...caminho]">) {
  const caminho = (await params).caminho.join("/");
  if (!CAMINHO.test(caminho)) return new Response("Não encontrado", { status: 404 });
  const arquivo = await get(`blog/${caminho}`, { access: "private" });
  if (!arquivo || arquivo.statusCode !== 200) return new Response("Não encontrado", { status: 404 });
  return new Response(arquivo.stream, {
    headers: {
      "content-type": arquivo.blob.contentType ?? "application/octet-stream",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
