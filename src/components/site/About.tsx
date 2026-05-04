const founderImg = "/nalda foto.png";

const About = () => {
  return (
    <section id="firma" className="py-16 md:py-28 lg:py-40 bg-ivory-deep">
      <div className="container-editorial grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Founder portrait */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 border border-gold/50 translate-x-4 translate-y-4" aria-hidden />
          <div className="relative aspect-square md:aspect-[4/5] overflow-hidden bg-ink">
            <img
              src={founderImg}
              alt="Nalda Lizardo, fundadora de la firma"
              loading="lazy"
              className="h-full w-full object-cover"
              width={1024}
              height={1280}
            />
          </div>
          <div className="mt-6 border-t border-stone pt-6">
            <p className="font-serif text-2xl text-ink leading-tight">Nalda Lizardo</p>
            <p className="mt-2 text-[11px] tracking-[0.24em] uppercase text-accent font-semibold">
              Fundadora · Directora legal
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 lg:pt-2">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-10 bg-gold" />
            <p className="eyebrow">La firma</p>
          </div>
          <h2 className="font-serif text-3xl md:text-[56px] leading-[1.02] text-ink tracking-[-0.01em]">
            Acompañamos decisiones complejas con{" "}
            <span className="italic text-ink-soft">claridad jurídica</span> y criterio estratégico.
          </h2>

          <blockquote className="mt-12 border-l-2 border-gold pl-8">
            <p className="font-serif text-2xl md:text-[30px] leading-[1.25] text-ink italic">
              “Trabajamos donde el detalle técnico, el criterio legal y la decisión estratégica
              tienen que conversar. Ahí es donde aportamos valor real.”
            </p>
            <footer className="mt-6 text-[11px] tracking-[0.24em] uppercase text-muted-foreground font-semibold">
              — Nalda Lizardo, Fundadora
            </footer>
          </blockquote>

          <div className="mt-14 space-y-5 text-[16px] leading-[1.85] text-muted-foreground max-w-2xl">
            <p>
              <span className="text-ink font-medium">Nalda Lizardo Legal Consulting S.R.L.</span>{" "}
              es una firma legal-consultiva enfocada en derecho público, derecho corporativo y
              acompañamiento institucional. Trabajamos junto a empresas, profesionales y
              organizaciones que operan en entornos exigentes.
            </p>
            <p>
              Integramos análisis jurídico, visión estratégica y estructura operativa para que
              cada cliente avance con seguridad, fortalezca su posición y responda con solidez a
              las exigencias del sector público y privado.
            </p>
          </div>

          <div className="mt-10 md:mt-14 grid sm:grid-cols-3 gap-px bg-stone border border-stone">
            {[
              { title: "Criterio", body: "Lectura técnica y jurídica de cada situación." },
              { title: "Estructura", body: "Procesos claros, documentados y replicables." },
              { title: "Resultado", body: "Decisiones con respaldo y trazabilidad." },
            ].map((b) => (
              <div key={b.title} className="bg-ivory p-5 md:p-7">
                <p className="text-[11px] tracking-[0.24em] uppercase text-accent font-semibold">
                  {b.title}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
