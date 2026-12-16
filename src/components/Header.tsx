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

export function Header() {
  return (
    <header className="container header">
      <Logo href="#" />
      <nav className="nav" aria-label="Principal">
        <a href="#catalogos">Catálogos</a>
        <a href="#produtos">Produtos</a>
        <a href="#como-funciona">Como funciona</a>
        <a className="nav__cta" href="#cadastro">
          Quero revender
        </a>
      </nav>
    </header>
  );
}
