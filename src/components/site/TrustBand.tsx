const pillars = [
  {
    title: "Asesoría legal especializada",
    desc: "Criterio técnico en derecho público y privado.",
  },
  {
    title: "Contratación pública",
    desc: "Acompañamiento experto en cada etapa del proceso.",
  },
  {
    title: "Consultoría empresarial",
    desc: "Soluciones orientadas a cumplimiento y resultados.",
  },
  {
    title: "Formación y capacitación",
    desc: "Equipos preparados para decidir con respaldo.",
  },
];

const TrustBand = () => {
  return (
    <section className="bg-ink text-ivory">
      <div className="container-editorial grid grid-cols-2 lg:grid-cols-4 gap-px bg-ivory/10">
        {pillars.map((p) => (
          <div key={p.title} className="bg-ink p-7 lg:p-9">
            <div className="h-px w-8 bg-gold mb-5" />
            <h3 className="font-serif text-xl text-ivory leading-snug">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory/70">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBand;
