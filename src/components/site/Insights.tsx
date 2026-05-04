import a1 from "@/assets/insight-1.jpg";
import a2 from "@/assets/insight-2.jpg";
import a3 from "@/assets/insight-3.jpg";

const articles = [
  {
    img: a1,
    cat: "Contratación Pública",
    date: "10 May 2026",
    title: "Cómo preparar una propuesta competitiva en procesos públicos",
  },
  {
    img: a2,
    cat: "Cumplimiento",
    date: "22 Abr 2026",
    title: "Claves del cumplimiento regulatorio para empresas en crecimiento",
  },
  {
    img: a3,
    cat: "Sector Público",
    date: "15 Mar 2026",
    title: "Lectura estratégica de pliegos y términos de referencia",
  },
];

const Insights = () => {
  return (
    <section id="articulos" className="bg-ivory-deep py-24 lg:py-32">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">Artículos & Conocimiento</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.08] text-ink">
              Conocimiento que también aporta valor.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <a href="#" className="link-underline text-[12px] tracking-[0.18em] uppercase font-semibold">
              Ver todos los artículos →
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {articles.map((a) => (
            <article key={a.title} className="group">
              <div className="aspect-[4/3] overflow-hidden mb-6 bg-stone">
                <img
                  src={a.img}
                  alt={a.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-accent font-semibold">
                <span>{a.cat}</span>
                <span className="h-px w-6 bg-stone" />
                <span className="text-muted-foreground tracking-[0.12em]">{a.date}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl leading-snug text-ink group-hover:text-ink-soft transition-colors">
                {a.title}
              </h3>
              <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold text-ink">
                Leer más <span className="text-accent" aria-hidden>→</span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
