const Footer = () => {
  return (
    <footer className="bg-ink text-ivory/70 border-t border-ivory/10">
      <div className="container-editorial py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl text-ivory">Nalda Lizardo Legal Consulting</p>
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold mt-2">S.R.L.</p>
          <p className="mt-6 text-sm leading-relaxed max-w-sm">
            Asesoría legal especializada, consultoría estratégica y formación profesional para
            decisiones que importan.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] tracking-[0.2em] uppercase text-ivory/50 mb-4">Navegación</p>
          <ul className="space-y-2 text-sm">
            {["Quiénes somos", "Servicios", "Contratación pública", "Capacitaciones", "Artículos", "Contacto"].map(
              (l) => (
                <li key={l}>
                  <a href="#" className="hover:text-ivory transition-colors">{l}</a>
                </li>
              )
            )}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[11px] tracking-[0.2em] uppercase text-ivory/50 mb-4">Contacto</p>
          <ul className="space-y-2 text-sm">
            <li>contacto@naldalizardo.com</li>
            <li>+1 (809) 555-0181</li>
            <li>Santo Domingo, República Dominicana</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-editorial py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} Nalda Lizardo Legal Consulting S.R.L. Todos los derechos reservados.</p>
          <p className="tracking-[0.18em] uppercase">Aviso legal · Privacidad</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
