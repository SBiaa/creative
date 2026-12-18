// Cria/atualiza as tabelas no banco. Rodar com:
//   npm run db:migrar
// Seguro para rodar de novo: só cria o que ainda não existe.
import { readFileSync } from "node:fs";
import { getMigrations } from "better-auth/db/migration";
import { auth } from "../src/lib/auth";
import { pool } from "../src/lib/db";

async function main() {
  const { toBeCreated, toBeAdded, runMigrations } = await getMigrations(auth.options);
  if (toBeCreated.length || toBeAdded.length) {
    console.log(
      "Login: criando",
      toBeCreated.map((t) => t.table).join(", ") || "-",
      "| colunas novas em",
      toBeAdded.map((t) => t.table).join(", ") || "-",
    );
    await runMigrations();
  } else {
    console.log("Login: tabelas já em dia");
  }
  await pool.query(readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8"));
  console.log("Tabelas da !Creative em dia");
  await pool.end();
}

main().catch(async (e) => {
  console.error(e);
  await pool.end();
  process.exit(1);
});
