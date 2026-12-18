import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";

// Um único pool por processo. Em dev o HMR recarrega módulos, então o pool
// fica guardado no globalThis para não abrir conexões novas a cada edição.
const g = globalThis as unknown as { creativePool?: Pool };

function criarPool() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  // Na Vercel (Fluid Compute) fecha conexões ociosas antes da instância pausar.
  attachDatabasePool(pool);
  return pool;
}

export const pool = g.creativePool ?? (g.creativePool = criarPool());
