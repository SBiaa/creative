import type { Metadata } from "next";
import Link from "next/link";
import "@/components/painel/painel.css";
import { FormEsqueci } from "./FormEsqueci";

export const metadata: Metadata = {
  title: "Esqueci minha senha — Painel !Creative",
  robots: { index: false },
};

export default function EsqueciSenhaPage() {
  return (
    <div className="pn pn-entrar">
      <div className="pn-entrar__caixa">
        <Link href="/" className="pn-marca">
          <span>!</span>Creative
        </Link>
        <div>
          <h1>Esqueci minha senha</h1>
          <p className="pn-entrar__rodape">Coloque o e-mail do seu acesso. Mandamos um link para criar uma senha nova.</p>
        </div>
        <FormEsqueci />
      </div>
    </div>
  );
}
