import type { Metadata } from "next";
import Link from "next/link";
import "@/components/painel/painel.css";
import { FormEntrar } from "./FormEntrar";

export const metadata: Metadata = {
  title: "Entrar — Painel !Creative",
  robots: { index: false },
};

export default function EntrarPage() {
  return (
    <div className="pn pn-entrar">
      <div className="pn-entrar__caixa">
        <Link href="/" className="pn-marca">
          <span>!</span>Creative
        </Link>
        <div>
          <h1>Entrar no painel</h1>
          <p className="pn-entrar__rodape">Para a equipe e revendedores(as) da !Creative.</p>
        </div>
        <FormEntrar />
      </div>
    </div>
  );
}
