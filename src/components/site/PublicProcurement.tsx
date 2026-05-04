const stages = [
  { n: "01", title: "Preparación", body: "Diagnóstico inicial, capacidad operativa y condiciones de partida." },
  { n: "02", title: "Requisitos", body: "Análisis documental y verificación de cumplimiento normativo." },
  { n: "03", title: "Oportunidades", body: "Detección y priorización de procesos alineados a su perfil." },
  { n: "04", title: "Evaluación", body: "Revisión de viabilidad económica, técnica y estratégica." },
  { n: "05", title: "Oferta", body: "Estructuración y presentación de propuestas competitivas." },
  { n: "06", title: "Formalización", body: "Acompañamiento hasta la suscripción y ejecución del contrato." },
];

const outcomes = [
  "Mayor preparación documental y técnica",
  "Mejor lectura de cada proceso y sus exigencias",
  "Capacidad de respuesta más sólida y oportuna",
  "Decisiones respaldadas en criterio jurídico",
];

const PublicProcurement = () => {
  return (
    <section id="contratacion" className="bg-ink text-ivory relative overflow-hidden">
      {/* Decorative atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-60 -right-40 h-[560px] w-[560px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-ink-soft/40 blur-3xl" />
      </div>

      <div className="container-editorial relative py-16 md:py-28 lg:py-40">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 md:gap-10 mb-12 md:mb-20 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-gold" />
              <p className="text-[11px] tracking-[0.28em] uppercase font-semibold text-gold">
                Pieza central · Especialidad
              </p>
            </div>
            <h2 className="font-serif text-[36px] md:text-[68px] leading-[0.98] text-ivory tracking-[-0.02em]">
              Una metodología clara para competir y ganar en{" "}
              <span className="italic text-gold">contratación pública</span>.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-ivory/75 leading-[1.8] border-l border-gold/50 pl-6">
              Acompañamos a empresas e instituciones a lo largo de las seis etapas críticas
              del proceso, con criterio jurídico, estructura operativa y visión estratégica.
            </p>
          </div>
        </div>

        {/* Stages — large, editorial, with vertical numbers */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ivory/10 border-y border-ivory/15">
          {stages.map((s, i) => (
            <article
              key={s.n}
              className="bg-ink p-6 md:p-10 lg:p-12 relative group hover:bg-ink-soft transition-colors duration-500"
            >
              <div className="flex items-start justify-between mb-10">
                <span className="font-serif text-[48px] md:text-[64px] leading-none text-gold">{s.n}</span>
                <span className="mt-3 text-[10px] tracking-[0.24em] uppercase text-ivory/45 font-semibold">
                  Etapa
                </span>
              </div>
              <div className="h-px w-full bg-ivory/15 mb-6" />
              <h3 className="font-serif text-[24px] md:text-[28px] leading-tight text-ivory">{s.title}</h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-ivory/70">{s.body}</p>
              {i < stages.length - 1 && (
                <span className="absolute top-12 right-10 text-gold/60 text-xl hidden lg:block" aria-hidden>
                  →
                </span>
              )}
            </article>
          ))}
        </div>

        {/* Outcomes / what the client gains */}
        <div className="mt-16 md:mt-24 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold mb-5">Qué gana usted</p>
            <h3 className="font-serif text-3xl md:text-[40px] leading-[1.05] text-ivory">
              Una ruta clara para participar mejor y decidir con respaldo.
            </h3>
          </div>
          <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-ivory/10 border border-ivory/15">
            {outcomes.map((o) => (
              <li key={o} className="bg-ink p-5 md:p-6 lg:p-7 flex items-start gap-4">
                <span className="font-serif text-gold text-xl mt-0.5">✦</span>
                <span className="text-[15px] leading-[1.7] text-ivory/85">{o}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-ivory/15 pt-10">
          <p className="font-serif text-2xl md:text-[28px] leading-snug text-ivory max-w-2xl">
            Convertimos el proceso en una ventaja competitiva.
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-4 bg-gold text-ink px-8 py-5 text-[12px] font-semibold tracking-[0.18em] uppercase hover:bg-ivory transition-colors"
          >
            Hablemos de su caso <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PublicProcurement;
