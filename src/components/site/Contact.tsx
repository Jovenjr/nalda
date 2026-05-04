const Contact = () => {
  return (
    <section id="contacto" className="bg-ink text-ivory py-24 lg:py-32 relative overflow-hidden">
      <div className="container-editorial grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-10 bg-gold" />
            <p className="text-[11px] tracking-[0.28em] uppercase font-semibold text-gold">
              Próximo paso
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-[56px] leading-[1.02] text-ivory tracking-[-0.01em]">
            Conversemos sobre cómo fortalecer su{" "}
            <span className="italic text-gold">participación</span> y capacidad de respuesta.
          </h2>
          <p className="mt-8 text-ivory/80 leading-[1.8] max-w-md">
            En una primera conversación revisamos su situación actual, identificamos
            oportunidades concretas y le proponemos una ruta de acompañamiento clara.
            Sin compromiso, con confidencialidad total.
          </p>

          <ul className="mt-8 space-y-3 text-[14px] text-ivory/80">
            {[
              "Diagnóstico inicial sin costo",
              "Respuesta en menos de 24 horas hábiles",
              "Acompañamiento por etapas, no por encargo aislado",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="text-gold mt-0.5">✦</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-12 space-y-6">
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold font-semibold">Correo</dt>
              <dd className="mt-2 font-serif text-xl text-ivory">contacto@naldalizardo.com</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold font-semibold">WhatsApp</dt>
              <dd className="mt-2 font-serif text-xl text-ivory">+1 (849) 206-5925</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold font-semibold">Oficina</dt>
              <dd className="mt-2 text-ivory/80">
                Santo Domingo, República Dominicana
                <br /> Atención con cita previa
              </dd>
            </div>
          </dl>
        </div>

        <form
          className="lg:col-span-7 grid sm:grid-cols-2 gap-x-6 gap-y-7 bg-ink-soft/30 border border-ivory/10 p-8 lg:p-10"
          onSubmit={(e) => e.preventDefault()}
        >
          {[
            { id: "nombre", label: "Nombre completo", type: "text" },
            { id: "correo", label: "Correo electrónico", type: "email" },
            { id: "telefono", label: "Teléfono", type: "tel" },
            { id: "empresa", label: "Empresa / Institución", type: "text" },
          ].map((f) => (
            <div key={f.id} className="flex flex-col">
              <label
                htmlFor={f.id}
                className="text-[11px] tracking-[0.2em] uppercase text-ivory/60 font-semibold mb-3"
              >
                {f.label}
              </label>
              <input
                id={f.id}
                type={f.type}
                className="bg-transparent border-b border-ivory/25 pb-3 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors"
                placeholder="—"
              />
            </div>
          ))}

          <div className="sm:col-span-2 flex flex-col">
            <label
              htmlFor="mensaje"
              className="text-[11px] tracking-[0.2em] uppercase text-ivory/60 font-semibold mb-3"
            >
              ¿Cómo podemos ayudarle?
            </label>
            <textarea
              id="mensaje"
              rows={4}
              className="bg-transparent border-b border-ivory/25 pb-3 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors resize-none"
              placeholder="Cuéntenos brevemente su consulta…"
            />
          </div>

          <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-4">
            <p className="text-[12px] text-ivory/55 max-w-sm">
              Respondemos en menos de 24 horas hábiles. Su consulta es confidencial.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-3 bg-gold text-ink px-8 py-4 text-[12px] font-semibold tracking-[0.16em] uppercase hover:bg-ivory transition-colors"
            >
              Agendar consulta <span aria-hidden>→</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
