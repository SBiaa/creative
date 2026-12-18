// Cria a primeira conta de admin (ou promove uma conta existente) e mostra o
// link para definir a senha. Uso:
//   npm run criar-admin -- email@exemplo.com "Seu nome" [https://endereco-do-site]
import { auth } from "../src/lib/auth";
import { criarLinkDeSenha } from "../src/lib/convite";
import { pool } from "../src/lib/db";

async function main() {
  const [email, nome, site = "http://localhost:3000"] = process.argv.slice(2);
  if (!email || !nome) {
    console.error('Uso: npm run criar-admin -- email@exemplo.com "Seu nome" [https://site]');
    process.exit(1);
  }
  const existente = await pool.query<{ id: string }>(
    `select id from "user" where lower(email) = lower($1)`,
    [email],
  );
  let userId = existente.rows[0]?.id;
  if (userId) {
    await pool.query(`update "user" set role = 'admin' where id = $1`, [userId]);
    console.log("Conta já existia: agora é admin.");
  } else {
    const { user } = await auth.api.createUser({ body: { email, name: nome, role: "admin" } });
    userId = user.id;
    console.log("Conta de admin criada.");
  }
  const link = await criarLinkDeSenha(userId, site.replace(/\/$/, ""));
  console.log("\nAbra este link para criar sua senha (vale 7 dias):\n" + link + "\n");
  await pool.end();
}

main().catch(async (e) => {
  console.error(e);
  await pool.end();
  process.exit(1);
});
