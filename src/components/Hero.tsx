import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <img
        src={hero}
        alt="Clínica Imperia Medicina Estética"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white pt-24">
        <p className="text-gold tracking-luxury text-xs md:text-sm uppercase mb-6 animate-fade-in">
          Medicina Estética Premium · Lima
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-6 animate-fade-in">
          Resalta tu belleza con
          <span className="block italic text-gold"> tratamientos de alto nivel</span>
        </h1>
        <p className="text-base md:text-lg text-white/85 max-w-2xl mx-auto mb-10 animate-fade-in">
          En Imperia combinamos ciencia, arte y atención humana para revelar tu mejor versión.
          Resultados naturales, elegantes y duraderos.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <a
            href="#contacto"
            className="bg-gold-gradient text-primary px-8 py-4 text-xs uppercase tracking-luxury rounded-sm hover:opacity-90 transition shadow-elegant"
          >
            Agenda tu evaluación
          </a>
          <a
            href="https://wa.me/message/7BYP3ZNSSJZTA1"
            target="_blank"
            rel="noreferrer"
            className="border border-white/70 text-white px-8 py-4 text-xs uppercase tracking-luxury rounded-sm hover:bg-white hover:text-primary transition"
          >
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-[10px] tracking-luxury uppercase">
        Scroll
      </div>
    </section>
  );
}
