"use server";

import { avisarNovoCadastro } from "@/lib/avisos-email";
import { camposDoCadastro, validarCadastro } from "@/lib/cadastro";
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

  const { nome, whatsapp, cidade, email } = camposDoCadastro(data);
  const origem = campo(data, "origem", 20) === "home" ? "home" : "revenda";

  const erro = validarCadastro({ nome, whatsapp, cidade, email });
  if (erro) return { ok: false, erro };
  const digitos = whatsapp.replace(/\D/g, "");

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
