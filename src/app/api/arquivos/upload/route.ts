import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { auth } from "@/lib/auth";
import { ehEquipe } from "@/lib/papeis";

// Gera a autorização para o navegador da equipe enviar o arquivo direto ao
// Blob (sem passar pelo limite de 4,5 MB das funções).
export async function POST(request: Request) {
  const sessao = await auth.api.getSession({ headers: request.headers });
  if (!sessao || !ehEquipe(sessao.user.role)) {
    return Response.json({ error: "Sem permissão" }, { status: 403 });
  }
  const body = (await request.json()) as HandleUploadBody;
  try {
    const resposta = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        // Imagens do blog: até 4 MB, porque são servidas por uma função.
        if (pathname.startsWith("blog/")) {
          return {
            addRandomSuffix: false,
            maximumSizeInBytes: 4 * 1024 * 1024,
            allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
          };
        }
        if (!pathname.startsWith("arquivos/")) throw new Error("Caminho inválido");
        return {
          addRandomSuffix: false,
          maximumSizeInBytes: 200 * 1024 * 1024,
          allowedContentTypes: [
            "application/pdf",
            "image/*",
            "video/*",
            "application/zip",
            "application/x-zip-compressed",
          ],
        };
      },
    });
    return Response.json(resposta);
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 400 });
  }
}
