import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TrustBand from "@/components/site/TrustBand";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import PublicProcurement from "@/components/site/PublicProcurement";
import Trainings from "@/components/site/Trainings";
import Insights from "@/components/site/Insights";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <TrustBand />
      <About />
      <Services />
      <PublicProcurement />
      <Trainings />
      <Insights />
      <Contact />

      <section className="bg-ivory py-20 text-center border-t border-stone flex flex-col items-center justify-center">
        <p className="text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-6">Área Exclusiva</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink mb-10 max-w-2xl mx-auto">Propuesta de Presencia Digital Profesional</h2>
        <a href="/propuesta" className="inline-flex items-center gap-4 bg-ink text-ivory px-10 py-5 text-[13px] font-semibold tracking-[0.18em] uppercase hover:bg-gold hover:text-ink transition-colors shadow-lg">
          Ver Propuesta Integral <span aria-hidden>→</span>
        </a>
      </section>

      <Footer />

      <a
        href="https://wa.me/18492065925"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-olive text-ivory px-5 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase shadow-soft hover:bg-ink transition-colors"
      >
        WhatsApp <span aria-hidden>→</span>
      </a>
    </main>
  );
};

export default Index;
