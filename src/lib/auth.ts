import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins/admin";
import { adminAc, defaultStatements, userAc } from "better-auth/plugins/admin/access";
import { createAccessControl } from "better-auth/plugins/access";
import { pool } from "./db";
import { enviarEmail } from "./email";

// Papéis do painel (ver lib/papeis.ts). Só "admin" mexe em contas pelo
// Better Auth; o que equipe e revendedor podem ver é checado nas páginas.
const ac = createAccessControl(defaultStatements);
const roles = {
  admin: ac.newRole(adminAc.statements),
  equipe: ac.newRole(userAc.statements),
  revendedor: ac.newRole(userAc.statements),
};

// Endereço de produção que a Vercel informa (ex.: creative.vercel.app).
const producao = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const auth = betterAuth({
  database: pool,
  // Aceita o site de produção, as prévias da Vercel e o localhost; o endereço
  // usado em cada pedido vem do próprio pedido.
  baseURL: {
    allowedHosts: [
      "localhost:3000",
      "*.vercel.app",
      ...(producao ? [producao] : []),
    ],
    fallback: producao ? `https://${producao}` : "http://localhost:3000",
  },
  emailAndPassword: {
    enabled: true,
    // Ninguém cria conta sozinho: a equipe aprova o cadastro e manda o link
    // para a pessoa criar a senha.
    disableSignUp: true,
    minPasswordLength: 8,
    revokeSessionsOnPasswordReset: true,
    // "Esqueci minha senha": o link leva para a mesma tela de criar senha.
    resetPasswordTokenExpiresIn: 60 * 60,
    sendResetPassword: async ({ user, url, token }) => {
      const link = `${new URL(url).origin}/definir-senha?token=${token}`;
      await enviarEmail({
        para: user.email,
        assunto: "Trocar sua senha do painel !Creative",
        titulo: "Vamos criar uma senha nova",
        paragrafos: [
          `Oi, ${user.name.split(" ")[0]}!`,
          "Alguém pediu para trocar a senha do seu acesso ao painel da !Creative. Clique no botão para criar uma senha nova. O link vale por 1 hora.",
        ],
        botao: { texto: "Criar senha nova", url: link },
        nota: "Se não foi você, pode ignorar este e-mail: sua senha continua a mesma.",
      });
    },
  },
  session: {
    // Cookie assinado evita uma ida ao banco a cada página.
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  plugins: [
    admin({ ac, roles, defaultRole: "revendedor", adminRoles: ["admin"] }),
    nextCookies(), // sempre por último
  ],
});

export type Sessao = typeof auth.$Infer.Session;
