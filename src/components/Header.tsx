import Link from "next/link";

export function Logo({ href }: { href?: string }) {
  const inner = (
    <>
      <span className="logo__bang">!</span>
      <span className="logo__name">Creative</span>
      <span className="logo__tag">studio</span>
    </>
  );
  return href ? (
    <a className="logo" href={href} aria-label="!Creative studio — início">
      {inner}
    </a>
  ) : (
    <div className="logo">{inner}</div>
  );
}

// base = "/" quando o cabeçalho aparece fora da home (ex.: no blog).
export function Header({ base = "" }: { base?: string }) {
  return (
    <header className="container header">
      <Logo href={base || "#"} />
      <nav className="nav" aria-label="Principal">
        <a className="nav__secao" href={`${base}#catalogos`}>Catálogos</a>
        <a className="nav__secao" href={`${base}#produtos`}>Produtos</a>
        <a className="nav__secao" href={`${base}#como-funciona`}>Como funciona</a>
        <Link className="nav__secao" href="/blog">
          Blog
        </Link>
        <Link className="nav__entrar" href="/entrar">
          Entrar
        </Link>
        <a className="nav__cta" href={`${base}#cadastro`}>
          Quero revender
        </a>
      </nav>
    </header>
  );
}
