import { issueSignedToken, presignUrl } from "@vercel/blob";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

const UUID = /^[0-9a-f-]{36}$/i;

// Só quem está logado baixa. Em vez de passar o arquivo pela função (limite de
// 4,5 MB), gera um link assinado do Blob que vale 10 minutos e redireciona.
export async function GET(request: Request, { params }: RouteContext<"/painel/arquivos/[id]/baixar">) {
  const sessao = await auth.api.getSession({ headers: request.headers });
  if (!sessao) return new Response("Faça login", { status: 401 });
  const { id } = await params;
  if (!UUID.test(id)) return new Response("Não encontrado", { status: 404 });

  const { rows } = await pool.query<{ pathname: string }>(`select pathname from arquivo where id = $1`, [id]);
  if (!rows[0]) return new Response("Não encontrado", { status: 404 });

  const validUntil = Date.now() + 10 * 60 * 1000;
  const token = await issueSignedToken({ pathname: rows[0].pathname, operations: ["get"], validUntil });
  const { presignedUrl } = await presignUrl(token, {
    operation: "get",
    pathname: rows[0].pathname,
    access: "private",
    validUntil,
  });
  return Response.redirect(presignedUrl, 302);
}
