const items = [
  {
    title: "Actualización normativa",
    body: "Programas para mantener a equipos al día con marcos regulatorios y mejores prácticas.",
  },
  {
    title: "Formación especializada",
    body: "Sesiones aplicadas en contratación pública, cumplimiento y gestión legal.",
  },
  {
    title: "Talleres prácticos",
    body: "Espacios orientados a la toma de decisiones y la resolución de casos reales.",
  },
];

const Trainings = () => {
  return (
    <section id="capacitaciones" className="py-24 lg:py-32">
      <div className="container-editorial grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5">Capacitaciones</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.08] text-ink">
            Formación aplicada para equipos y profesionales.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
            Diseñamos capacitaciones orientadas a la práctica, la actualización y la comprensión
            de procesos clave en materia legal, regulatoria y de contratación pública.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-stone border-y border-stone">
            {items.map((it, i) => (
              <li key={it.title} className="py-7 grid grid-cols-12 gap-6 items-start group">
                <span className="col-span-2 md:col-span-1 font-serif text-xl text-accent">
                  0{i + 1}
                </span>
                <div className="col-span-10 md:col-span-11 flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-8">
                  <h3 className="font-serif text-2xl text-ink leading-tight md:w-1/3">
                    {it.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed md:flex-1">{it.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Trainings;
