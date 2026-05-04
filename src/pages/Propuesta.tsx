import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

const Propuesta = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        
        // Si llegamos al final, volvemos al inicio
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          // Desplazamos un poco a la derecha (el snap se encarga de alinear)
          carouselRef.current.scrollBy({ left: 350, behavior: "smooth" });
        }
      }
    }, 2500); // 2.5 segundos por slide
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const stopAutoPlay = () => setIsAutoPlaying(false);

  return (
    <main className="min-h-screen bg-ivory">
      <Header />

      <section className="py-16 md:py-28 bg-ink text-ivory">
        <div className="container-editorial">
          <p className="eyebrow text-gold mb-6">Propuesta Exclusiva</p>
          <h1 className="font-serif text-[40px] md:text-[64px] leading-tight text-ivory tracking-tight mb-8">
            Presencia Digital Profesional para <br className="hidden md:block" />
            <span className="italic text-gold">Nalda Lizardo Abogados & Consultores</span>
          </h1>
          <p className="text-lg md:text-xl text-ivory/80 max-w-3xl leading-relaxed">
            Preparé dos opciones estructuradas como paquetes integrales para que puedas elegir según el nivel de presencia y producción que quieras manejar. Ambas incluyen la página web completa con hosting y dominio por dos años. La diferencia principal está en la producción de contenido mensual.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-ivory-deep">
        <div className="container-editorial grid lg:grid-cols-2 gap-12">
          {/* Opción 1 */}
          <div className="bg-ivory border-t-4 border-gold p-8 md:p-12 shadow-soft">
            <span className="inline-block px-3 py-1 bg-gold text-ink text-[11px] uppercase tracking-wider font-semibold mb-6">Opción Recomendada</span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-2">Paquete Premium Integral</h2>
            <p className="text-muted-foreground mb-8">Para clientes que quieren verse más profesionales, atraer confianza y tener presencia constante.</p>
            
            <div className="mb-8">
              <h3 className="font-semibold text-ink uppercase tracking-wider text-sm mb-4 border-b border-stone pb-2">Inversión inicial web completa</h3>
              <p className="text-3xl font-serif text-ink mb-4">$600 USD</p>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li>Diseño y desarrollo de página web completa.</li>
                <li>Secciones: Home, Quiénes somos, Servicios, Contratación pública, Capacitaciones, Artículos, Contacto.</li>
                <li>Formulario funcional y Botón de WhatsApp.</li>
                <li>Diseño responsive para móvil.</li>
                <li>Optimización básica SEO e integración con redes sociales.</li>
                <li>Hosting y Dominio .com por 2 años, SSL / seguridad básica.</li>
                <li>Carga de contenido inicial y ajustes finales.</li>
              </ul>
              <p className="text-xs text-muted-foreground mt-4 italic">* El correo corporativo se cotiza aparte dependiendo de la cantidad de usuarios.</p>
            </div>

            <div>
              <h3 className="font-semibold text-ink uppercase tracking-wider text-sm mb-4 border-b border-stone pb-2">Manejo de Redes Mensual Premium</h3>
              <p className="text-3xl font-serif text-ink mb-4">$150 USD <span className="text-sm font-sans text-muted-foreground">/ mes</span></p>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li>2 a 3 publicaciones semanales (8-12 piezas mensuales).</li>
                <li>Posts institucionales, carruseles educativos, contenido de autoridad, Reels/videos cortos.</li>
                <li>Copywriting de cada publicación y Diseño gráfico.</li>
                <li>Calendario mensual de contenido.</li>
                <li><strong>1 sesión mensual de grabación de video y fotos.</strong></li>
                <li>Actualización mensual de su página de blog o artículos.</li>
                <li>Edición básica de videos y adaptación a diferentes redes.</li>
              </ul>
            </div>
          </div>

          {/* Opción 2 */}
          <div className="bg-ivory border-t-4 border-ink p-8 md:p-12 shadow-soft opacity-90">
            <span className="inline-block px-3 py-1 bg-stone text-ink text-[11px] uppercase tracking-wider font-semibold mb-6">Opción Alternativa</span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-2">Paquete Profesional</h2>
            <p className="text-muted-foreground mb-8">Para clientes que quieren presencia seria, pero con menor inversión mensual (sin grabación presencial).</p>
            
            <div className="mb-8">
              <h3 className="font-semibold text-ink uppercase tracking-wider text-sm mb-4 border-b border-stone pb-2">Inversión inicial web completa</h3>
              <p className="text-3xl font-serif text-ink mb-4">$400 USD</p>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li>Página web completa con diseño profesional.</li>
                <li>Secciones principales y formulario / WhatsApp.</li>
                <li>Diseño responsive y SEO básico.</li>
                <li>Hosting y Dominio .com por 2 años.</li>
                <li>Carga inicial de contenido.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-ink uppercase tracking-wider text-sm mb-4 border-b border-stone pb-2">Manejo de Redes Mensual Eficiente</h3>
              <p className="text-3xl font-serif text-ink mb-4">$100 USD <span className="text-sm font-sans text-muted-foreground">/ mes</span></p>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li>2 publicaciones semanales (8 piezas mensuales).</li>
                <li>Posts profesionales, carruseles educativos, frases de autoridad.</li>
                <li>Videos tipo reel con imágenes de stock y voz en off enviada.</li>
                <li>Diseño, copywriting y calendario mensual.</li>
                <li>Actualización mensual de su página de blog o artículos.</li>
                <li className="text-ink/60"><em>* No incluye sesión mensual de grabación, fotos ni producción presencial.</em></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Muestras Visuales */}
      <section className="py-16 md:py-24 bg-ink text-ivory overflow-hidden">
        <div className="container-editorial">
          <div className="mb-16">
            <h2 className="font-serif text-3xl md:text-5xl text-ivory mb-4">Muestras de Diseño para Redes Sociales</h2>
            <p className="text-ivory/70 max-w-2xl">Ejemplos de cómo se verá el contenido institucional y educativo en las plataformas digitales, manteniendo la elegancia y autoridad de la firma.</p>
          </div>

          <h3 className="text-xl font-serif text-gold mb-8">Posts Individuales</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-20">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-ivory/10 flex items-center justify-center overflow-hidden border border-ivory/20">
                <img src={`/post/post 00${i}.png`} alt={`Muestra Post ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-serif text-gold">Secuencia de Carrusel (Contenido Educativo)</h3>
            <span className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ivory/50">
              Deslizar <span aria-hidden>→</span>
            </span>
          </div>
          
          {/* Indicador móvil */}
          <p className="sm:hidden text-xs text-ivory/50 uppercase tracking-widest mb-6 flex items-center gap-2">
            <span aria-hidden>←</span> Deslizar para ver más <span aria-hidden>→</span>
          </p>

          {/* Carrusel con padding lateral para mostrar que hay más elementos cortados */}
          <div 
            ref={carouselRef}
            onTouchStart={stopAutoPlay}
            onMouseDown={stopAutoPlay}
            onWheel={stopAutoPlay}
            className="flex gap-4 overflow-x-auto pb-8 snap-x scrollbar-thin scrollbar-thumb-gold/30 scrollbar-track-transparent"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="w-[85vw] sm:w-[60vw] md:w-[400px] flex-shrink-0 aspect-square bg-ivory/10 flex items-center justify-center overflow-hidden border border-ivory/20 snap-center first:ml-0 last:mr-8">
                <img src={`/carrousel/nalda-carousel-slide-0${i}.png`} alt={`Slide Carrusel ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          
          <div className="mt-20 border-t border-ivory/20 pt-16 text-center">
             <h3 className="font-serif text-2xl md:text-4xl mb-6">Iniciemos este proyecto</h3>
             <p className="text-ivory/70 max-w-xl mx-auto mb-10">Si iniciamos con web + redes, la estructura visual de marca y plantillas iniciales van incluidas dentro del proyecto para un lanzamiento potente.</p>

          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default Propuesta;
