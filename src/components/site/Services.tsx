const services = [
  {
    n: "01",
    title: "Consultoría inicial",
    body:
      "Evaluamos su situación actual y definimos requisitos, fortalezas y áreas de mejora para avanzar con preparación.",
  },
  {
    n: "02",
    title: "Identificación de oportunidades",
    body:
      "Detectamos procesos alineados al perfil de su empresa y priorizamos los de mayor valor estratégico.",
  },
  {
    n: "03",
    title: "Análisis de viabilidad",
    body:
      "Estudiamos la conveniencia económica, operativa y estratégica de cada oportunidad antes de participar.",
  },
  {
    n: "04",
    title: "Elaboración de propuestas",
    body:
      "Estructuramos ofertas sólidas, claras y alineadas con los requerimientos del proceso.",
  },
  {
    n: "05",
    title: "Formalización del contrato",
    body:
      "Acompañamos la etapa posterior a la adjudicación para asegurar cumplimiento y orden documental.",
  },
  {
    n: "06",
    title: "Capacitaciones",
    body:
      "Espacios formativos para fortalecer conocimientos, criterios y capacidades de respuesta.",
  },
];

const Services = () => {
  return (
    <section id="servicios" className="bg-ivory-deep py-16 md:py-24 lg:py-32">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-12 gap-6 md:gap-10 items-end mb-10 md:mb-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">Servicios</p>
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.08] text-ink">
              Servicios diseñados para acompañar cada etapa.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted-foreground leading-relaxed">
              Acompañamiento integral para empresas y profesionales que necesitan preparación,
              análisis, estructura y respaldo experto en cada decisión.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone border border-stone">
          {services.map((s) => (
            <article
              key={s.n}
              className="group relative bg-ivory p-6 md:p-9 lg:p-10 transition-colors duration-500 hover:bg-ink hover:text-ivory"
            >
              <div className="flex items-baseline justify-between mb-8">
                <span className="font-serif text-2xl md:text-3xl text-accent group-hover:text-gold transition-colors">
                  {s.n}
                </span>
                <span className="h-px w-10 bg-stone group-hover:bg-gold transition-colors" />
              </div>
              <h3 className="font-serif text-2xl leading-snug text-ink group-hover:text-ivory transition-colors">
                {s.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground group-hover:text-ivory/75 transition-colors">
                {s.body}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-semibold text-ink group-hover:text-gold transition-colors">
                Conocer más <span aria-hidden>→</span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
