"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type ItemMenu = { href: string; rotulo: string; conta?: number };

export function Menu({ itens }: { itens: ItemMenu[] }) {
  const atual = usePathname();
  return (
    <nav className="pn-nav" aria-label="Painel">
      {itens.map((item) => {
        const ativo = item.href === "/painel" ? atual === item.href : atual.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} aria-current={ativo ? "page" : undefined}>
            {item.rotulo}
            {!!item.conta && (
              <span className="pn-nav__conta" aria-label={`${item.conta} novo${item.conta > 1 ? "s" : ""}`}>
                {item.conta}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
