import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import "@/components/painel/painel.css";
import { Menu, type ItemMenu } from "@/components/painel/Menu";
import { Sair } from "@/components/painel/Sair";
import { contadoresMenu } from "@/lib/leitura";
import { ehEquipe } from "@/lib/papeis";
import { getSessao } from "@/lib/sessao";

export const metadata: Metadata = {
  title: { default: "Painel !Creative", template: "%s — Painel !Creative" },
  robots: { index: false },
};

export default function PainelLayout({ children }: LayoutProps<"/painel">) {
  return (
    <div className="pn">
      <header className="pn-top">
        <Link href="/painel" className="pn-marca">
          <span>!</span>Creative
        </Link>
        <Suspense fallback={<div className="pn-nav" />}>
          <Topo />
        </Suspense>
      </header>
      <main className="pn-main">{children}</main>
    </div>
  );
}

// Itens do menu conforme o papel de quem entrou.
async function Topo() {
  const sessao = await getSessao();
  if (!sessao) return null;
  const equipe = ehEquipe(sessao.user.role);
  const conta = await contadoresMenu(sessao.user.id, equipe);
  const itens: ItemMenu[] = equipe
    ? [
        { href: "/painel", rotulo: "Início" },
        { href: "/painel/cadastros", rotulo: "Cadastros" },
        { href: "/painel/pedidos", rotulo: "Pedidos" },
        { href: "/painel/comissoes", rotulo: "Comissões" },
        { href: "/painel/produtos", rotulo: "Produtos" },
        { href: "/painel/mensagens", rotulo: "Mensagens", conta: conta.mensagens },
        { href: "/painel/avisos", rotulo: "Avisos" },
        { href: "/painel/arquivos", rotulo: "Arquivos" },
        { href: "/painel/blog", rotulo: "Blog" },
      ]
    : [
        { href: "/painel", rotulo: "Início" },
        { href: "/painel/pedidos", rotulo: "Meus pedidos" },
        { href: "/painel/comissoes", rotulo: "Comissões" },
        { href: "/painel/avisos", rotulo: "Avisos", conta: conta.avisos },
        { href: "/painel/arquivos", rotulo: "Arquivos" },
        { href: "/painel/blog", rotulo: "Conteúdos" },
        { href: "/painel/mensagens", rotulo: "Dúvidas e ideias", conta: conta.mensagens },
      ];
  return (
    <>
      <Menu itens={itens} />
      <div className="pn-user">
        <span>{sessao.user.name}</span>
        <Sair />
      </div>
    </>
  );
}
