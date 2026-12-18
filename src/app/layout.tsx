import type { Metadata } from "next";
import { Caveat_Brush, Chelsea_Market, Special_Elite } from "next/font/google";
import "./globals.css";

const chelsea = Chelsea_Market({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-body",
});

const caveat = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const elite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-type",
});

// Endereço de produção que a Vercel informa; sem ele (localhost) as prévias
// apontam para o servidor local.
const producao = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const titulo = "!Creative studio — Seja revendedor(a)";
const descricao =
  "Revenda presentes com arte única, catálogo novo todo mês e comissão em cada venda. Canecas, almofadas, chaveiros, chinelos, squeezes e kits para empresas.";

export const metadata: Metadata = {
  metadataBase: new URL(producao ? `https://${producao}` : "http://localhost:3000"),
  title: titulo,
  description: descricao,
  // Prévia do link no WhatsApp e no Instagram (a imagem vem de opengraph-image.tsx).
  openGraph: {
    title: titulo,
    description: descricao,
    siteName: "!Creative studio",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${chelsea.variable} ${caveat.variable} ${elite.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
