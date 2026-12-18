import { mkdir, writeFile } from "node:fs/promises";
import nodemailer from "nodemailer";
import { pool } from "./db";

// E-mails do site, enviados pela conta Gmail da !Creative (SMTP com senha de
// app). Sem GMAIL_USER / GMAIL_APP_PASSWORD nada é enviado: o site segue
// funcionando e só fica um aviso no log. Em desenvolvimento, sem a senha, o
// e-mail vai para o terminal e para .next/emails/ (para conferir o visual). Quando houver domínio próprio, trocar
// o transporte aqui (ex.: Resend) e o resto do código continua igual.

const usuario = process.env.GMAIL_USER;
const senha = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");

const transporte =
  usuario && senha
    ? nodemailer.createTransport({ service: "gmail", auth: { user: usuario, pass: senha } })
    : null;

export function emailLigado() {
  return transporte !== null;
}

export type Email = {
  para: string | string[];
  assunto: string;
  titulo: string;
  paragrafos: string[];
  botao?: { texto: string; url: string };
  // Texto pequeno no fim (ex.: "Se não foi você, ignore").
  nota?: string;
};

// Devolve true se o Gmail aceitou a mensagem. Nunca lança erro: e-mail não
// pode derrubar a ação que o disparou.
export async function enviarEmail(e: Email): Promise<boolean> {
  const para = (Array.isArray(e.para) ? e.para : [e.para]).filter(Boolean);
  if (!para.length) return false;
  if (!transporte && process.env.NODE_ENV === "development") {
    const arquivo = `.next/emails/${Date.now()}.html`;
    await mkdir(".next/emails", { recursive: true });
    await writeFile(arquivo, html(e));
    console.log(`[email:dev] para ${para.join(", ")} | ${e.assunto} | ${arquivo}\n${texto(e)}`);
    return true;
  }
  if (!transporte) {
    console.warn(`[email] GMAIL_USER/GMAIL_APP_PASSWORD não configurados; não enviado: "${e.assunto}"`);
    return false;
  }
  try {
    await transporte.sendMail({
      from: { name: "!Creative", address: usuario! },
      // Vários destinatários vão em cópia oculta: ninguém vê o e-mail do outro.
      ...(para.length === 1 ? { to: para[0] } : { to: usuario!, bcc: para }),
      subject: e.assunto,
      html: html(e),
      text: texto(e),
    });
    return true;
  } catch (erro) {
    console.error(`[email] falhou ao enviar "${e.assunto}":`, erro);
    return false;
  }
}

// Avisa todo mundo da equipe (admin e equipe).
export async function avisarEquipe(e: Omit<Email, "para">) {
  const { rows } = await pool.query<{ email: string }>(
    `select email from "user" where role in ('admin', 'equipe') and coalesce(banned, false) = false`,
  );
  return enviarEmail({ ...e, para: rows.map((r) => r.email) });
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function texto(e: Email) {
  return [e.titulo, "", ...e.paragrafos, ...(e.botao ? ["", `${e.botao.texto}: ${e.botao.url}`] : []), ...(e.nota ? ["", e.nota] : [])].join(
    "\n",
  );
}

function html(e: Email) {
  const paragrafos = e.paragrafos
    .map((p) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.5;color:#2b2b2b;white-space:pre-line">${esc(p)}</p>`)
    .join("");
  const botao = e.botao
    ? `<p style="margin:24px 0"><a href="${esc(e.botao.url)}" style="display:inline-block;background:#00348f;color:#ffffff;text-decoration:none;font-weight:700;font-size:16px;padding:13px 24px;border-radius:999px">${esc(e.botao.texto)}</a></p>
       <p style="margin:0 0 14px;font-size:13px;color:#6b6b6b">Se o botão não abrir, copie este endereço:<br><a href="${esc(e.botao.url)}" style="color:#00348f;word-break:break-all">${esc(e.botao.url)}</a></p>`
    : "";
  const nota = e.nota ? `<p style="margin:20px 0 0;font-size:13px;color:#6b6b6b">${esc(e.nota)}</p>` : "";
  return `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#fbf4e9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;padding:28px 26px">
<p style="margin:0 0 20px;font-size:20px;font-weight:800;color:#00348f"><span style="color:#ff8d0b">!</span>Creative</p>
<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#00348f">${esc(e.titulo)}</h1>
${paragrafos}${botao}${nota}
</div></body></html>`;
}
