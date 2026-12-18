"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type ItemMenu = { href: string; rotulo: string };

export function Menu({ itens }: { itens: ItemMenu[] }) {
  const atual = usePathname();
  return (
    <nav className="pn-nav" aria-label="Painel">
      {itens.map((item) => {
        const ativo = item.href === "/painel" ? atual === item.href : atual.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} aria-current={ativo ? "page" : undefined}>
            {item.rotulo}
          </Link>
        );
      })}
    </nav>
  );
}
