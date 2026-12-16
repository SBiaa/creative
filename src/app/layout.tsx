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

export const metadata: Metadata = {
  title: "!Creative studio — Seja revendedor(a)",
  description:
    "Revenda presentes com arte única, catálogo novo todo mês e comissão em cada venda. Canecas, almofadas, chaveiros, chinelos, squeezes e kits para empresas.",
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
