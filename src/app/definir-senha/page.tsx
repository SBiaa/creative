import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import "@/components/painel/painel.css";
import { FormSenha } from "./FormSenha";

export const metadata: Metadata = {
  title: "Criar senha — Painel !Creative",
  robots: { index: false },
};

export default function DefinirSenhaPage() {
  return (
    <div className="pn pn-entrar">
      <div className="pn-entrar__caixa">
        <Link href="/" className="pn-marca">
          <span>!</span>Creative
        </Link>
        <div>
          <h1>Criar sua senha</h1>
          <p className="pn-entrar__rodape">Mínimo de 8 caracteres. Depois é só entrar com seu e-mail.</p>
        </div>
        <Suspense>
          <FormSenha />
        </Suspense>
      </div>
    </div>
  );
}
