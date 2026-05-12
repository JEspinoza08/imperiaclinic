import facial from "@/assets/facial.jpg";
import corporal from "@/assets/corporal.jpg";
import laser from "@/assets/laser.jpg";
import evaluacion from "@/assets/evaluacion.jpg";

const categories = [
  {
    img: facial,
    title: "Faciales",
    items: ["Botox", "Ácido hialurónico", "Armonización facial", "Perfilado mandibular", "Hidratación facial", "Skinboosters", "Rejuvenecimiento"],
  },
  {
    img: corporal,
    title: "Corporales",
    items: ["Reductores", "Reafirmantes", "Moldeamiento", "Tratamientos láser"],
  },
  {
    img: laser,
    title: "Depilación Láser",
    items: ["Rostro", "Axilas", "Piernas completas", "Bikini", "Cuerpo completo"],
  },
  {
    img: evaluacion,
    title: "Evaluaciones Médicas",
    items: ["Diagnóstico personalizado", "Plan de tratamiento", "Seguimiento profesional"],
  },
];

export function Treatments() {
  return (
    <section id="tratamientos" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-gold tracking-luxury text-xs uppercase mb-4">Nuestros tratamientos</p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Belleza diseñada a tu medida
          </h2>
          <p className="text-muted-foreground">
            Procedimientos médico-estéticos realizados por especialistas certificados, con tecnología de última generación.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((c) => (
            <article
              key={c.title}
              className="group relative overflow-hidden rounded-sm bg-card shadow-soft hover:shadow-elegant transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl md:text-3xl mb-4 text-primary">{c.title}</h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  {c.items.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-gold mt-1">✦</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
