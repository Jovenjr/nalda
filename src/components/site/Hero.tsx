import heroImg from "@/assets/hero-desk.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative overflow-hidden bg-ivory">
      {/* Background editorial frame */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 right-0 h-full w-[42%] bg-ink hidden lg:block" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-stone" />
      </div>

      <div className="container-editorial relative grid lg:grid-cols-12 gap-10 lg:gap-16 pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-32 lg:pb-40 items-center">
        <div className="lg:col-span-7 animate-fade-up relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-10 bg-gold" />
            <p className="text-[11px] tracking-[0.28em] uppercase font-semibold text-ink-soft">
              Contratación pública · Asesoría legal · Consultoría estratégica
            </p>
          </div>

          <h1 className="font-serif text-[42px] md:text-[52px] leading-[0.98] md:leading-[0.96] lg:text-[88px] text-ink tracking-[-0.02em]">
            Decisiones complejas,{" "}
            <span className="italic text-ink-soft">resueltas</span> con criterio jurídico.
          </h1>

          <p className="mt-10 max-w-xl text-[17px] md:text-[18px] leading-[1.7] text-muted-foreground">
            Firma legal-consultiva especializada en{" "}
            <span className="text-ink font-medium">contratación pública</span>, derecho
            corporativo y formación. Acompañamos a empresas e instituciones que necesitan
            preparación, estructura y respaldo en cada etapa.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-5">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-4 bg-ink text-ivory pl-8 pr-6 py-5 text-[12px] font-semibold tracking-[0.18em] uppercase hover:bg-gold hover:text-ink transition-colors"
            >
              Agendar consulta inicial
              <span className="inline-block h-px w-8 bg-gold group-hover:bg-ink transition-colors" />
              <span aria-hidden>→</span>
            </a>
            <a
              href="#contratacion"
              className="link-underline text-[12px] font-semibold tracking-[0.18em] uppercase text-ink"
            >
              Ver metodología <span aria-hidden>→</span>
            </a>
          </div>

          <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-xl border-t border-stone pt-8">
            {[
              { k: "+10", v: "Años de práctica integrada" },
              { k: "06", v: "Etapas de acompañamiento" },
              { k: "100%", v: "Confidencialidad y rigor" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-serif text-2xl md:text-3xl text-ink">{s.k}</p>
                <p className="mt-2 text-[11px] tracking-[0.18em] uppercase text-muted-foreground leading-snug">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: "150ms" }}>
          <div className="relative">
            <div
              className="absolute -inset-5 md:-inset-7 border border-gold/60 translate-x-5 translate-y-5 md:translate-x-7 md:translate-y-7"
              aria-hidden
            />
            <div className="relative aspect-square md:aspect-[4/5] overflow-hidden bg-ink">
              <img
                src={heroImg}
                alt="Firma legal: pluma sobre documento institucional"
                className="h-full w-full object-cover"
                width={1080}
                height={1350}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
                aria-hidden
              />
            </div>
            <div className="absolute -left-4 md:-left-8 bottom-10 bg-ivory border-l-2 border-gold pl-5 pr-6 py-5 max-w-[260px] shadow-soft">
              <p className="text-[10px] tracking-[0.24em] uppercase text-accent font-semibold">
                Especialidad
              </p>
              <p className="mt-3 font-serif text-xl leading-snug text-ink">
                Contratación pública e institucional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
