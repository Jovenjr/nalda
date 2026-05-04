const Header = () => {
  const links = [
    { href: "/#inicio", label: "Inicio" },
    { href: "/#firma", label: "Quiénes somos" },
    { href: "/#servicios", label: "Servicios" },
    { href: "/#contratacion", label: "Contratación pública" },
    { href: "/#capacitaciones", label: "Capacitaciones" },
    { href: "/#articulos", label: "Artículos" },
    { href: "/#contacto", label: "Contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-ivory/85 backdrop-blur supports-[backdrop-filter]:bg-ivory/70">
      <div className="container-editorial flex h-20 items-center justify-between gap-8">
        <a href="/#inicio" className="flex items-center gap-2">
          <img src="/logo N 1.png" alt="Nalda Lizardo Logo" className="h-10 md:h-12 w-auto" />
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-ink-soft hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="/#contacto"
          className="hidden md:inline-flex items-center gap-2 bg-ink text-ivory px-5 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-ink-soft transition-colors"
        >
          Agendar consulta
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
