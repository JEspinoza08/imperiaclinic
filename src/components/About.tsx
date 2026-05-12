import doctora from "@/assets/doctora.jpg";

export function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img
            src={doctora}
            alt="Especialista de Imperia Medicina Estética"
            loading="lazy"
            className="w-full aspect-[4/5] object-cover rounded-sm shadow-elegant"
          />
          <div className="absolute -bottom-6 -right-6 bg-gold-gradient text-primary p-6 rounded-sm shadow-elegant hidden md:block">
            <div className="font-display text-4xl">+10</div>
            <div className="text-[10px] uppercase tracking-luxury">Años de experiencia</div>
          </div>
        </div>

        <div>
          <p className="text-gold tracking-luxury text-xs uppercase mb-4">Nuestra especialista</p>
          <h2 className="font-display text-4xl md:text-5xl mb-6 text-primary">
            Manos expertas, <em className="text-gold">mirada artística</em>
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Nuestro equipo médico-estético está liderado por profesionales certificados con
            amplia experiencia en armonización facial, medicina regenerativa y tecnología láser.
            En Imperia creemos que la belleza más poderosa es aquella que respeta tu esencia.
          </p>

          <ul className="space-y-3 mb-8">
            {[
              "Médicos colegiados y certificados",
              "Insumos de marca premium y trazables",
              "Protocolos personalizados por paciente",
              "Tecnología de última generación",
            ].map((i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className="text-gold">✦</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>

          <a
            href="#contacto"
            className="inline-block border border-primary text-primary px-8 py-4 text-xs uppercase tracking-luxury hover:bg-primary hover:text-primary-foreground transition rounded-sm"
          >
            Conoce al equipo
          </a>
        </div>
      </div>
    </section>
  );
}
