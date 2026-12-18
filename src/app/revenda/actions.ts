"use server";

import { avisarNovoCadastro } from "@/lib/avisos-email";
import { pool } from "@/lib/db";

export type ResultadoCadastro = { ok: true } | { ok: false; erro: string };

function campo(data: FormData, nome: string, max: number) {
  return String(data.get(nome) ?? "").trim().slice(0, max);
}

// Salva o pedido de cadastro de revendedor(a). Público: qualquer visitante
// do /revenda pode enviar.
export async function salvarCadastro(data: FormData): Promise<ResultadoCadastro> {
  // Campo escondido: só robôs preenchem.
  if (campo(data, "site", 200)) return { ok: true };

  const nome = campo(data, "nome", 120);
  const whatsapp = campo(data, "whatsapp", 30);
  const cidade = campo(data, "cidade", 120);
  const email = campo(data, "email", 200).toLowerCase();
  const origem = campo(data, "origem", 20) === "home" ? "home" : "revenda";

  const digitos = whatsapp.replace(/\D/g, "");
  if (!nome || !cidade || digitos.length < 10 || digitos.length > 13) {
    return { ok: false, erro: "Confira nome, WhatsApp com DDD e cidade." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, erro: "Esse e-mail parece incompleto." };
  }

  // Mesmo WhatsApp mandando de novo: atualiza o cadastro que ainda está aberto
  // em vez de criar outro.
  const atualizado = await pool.query(
    `update cadastro_revenda
        set nome = $1, cidade = $2, email = coalesce(nullif($3, ''), email), updated_at = now()
      where regexp_replace(whatsapp, '\\D', '', 'g') = $4
        and status in ('novo', 'contatado')`,
    [nome, cidade, email, digitos],
  );
  if (!atualizado.rowCount) {
    await pool.query(
      `insert into cadastro_revenda (nome, whatsapp, cidade, email, origem)
       values ($1, $2, $3, nullif($4, ''), $5)`,
      [nome, whatsapp, cidade, email, origem],
    );
    avisarNovoCadastro({ nome, cidade, whatsapp, email });
  }
  return { ok: true };
}
