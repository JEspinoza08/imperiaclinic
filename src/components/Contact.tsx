import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Ingresa tu nombre").max(80),
  phone: z.string().trim().min(6, "Ingresa un teléfono válido").max(20),
  treatment: z.string().trim().min(2, "Selecciona un tratamiento").max(80),
});

const treatments = [
  "Botox",
  "Ácido hialurónico",
  "Armonización facial",
  "Skinboosters",
  "Tratamientos corporales",
  "Depilación láser",
  "Evaluación médica",
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      treatment: String(form.get("treatment") ?? ""),
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisa los datos");
      return;
    }
    setError(null);
    const msg = `Hola Imperia, soy ${parsed.data.name}. Mi teléfono es ${parsed.data.phone} y me interesa: ${parsed.data.treatment}.`;
    window.open(`https://wa.me/message/7BYP3ZNSSJZTA1?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-gold tracking-luxury text-xs uppercase mb-4">Reserva tu cita</p>
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            Comencemos tu <em className="text-gold">transformación</em>
          </h2>
          <p className="text-primary-foreground/75 mb-8 leading-relaxed">
            Déjanos tus datos y te contactaremos por WhatsApp para coordinar tu evaluación personalizada.
          </p>

          <div className="space-y-4 text-sm text-primary-foreground/80">
            <div className="flex items-center gap-3">
              <span className="text-gold">✆</span>
              <a href="https://wa.me/message/7BYP3ZNSSJZTA1" className="hover:text-gold transition">WhatsApp directo</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gold">◎</span>
              <a href="https://instagram.com/imperiaclinic" className="hover:text-gold transition">@imperiaclinic</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gold">✦</span>
              <span>Lima, Perú</span>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="bg-background text-foreground p-8 md:p-10 rounded-sm shadow-elegant">
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase tracking-luxury mb-2">Nombre</label>
              <input
                name="name"
                required
                maxLength={80}
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-luxury mb-2">Teléfono</label>
              <input
                name="phone"
                required
                maxLength={20}
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-luxury mb-2">Tratamiento de interés</label>
              <select
                name="treatment"
                required
                defaultValue=""
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-sm"
              >
                <option value="" disabled>Selecciona uno</option>
                {treatments.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            {error && <p className="text-destructive text-xs">{error}</p>}
            {sent && <p className="text-gold text-xs">¡Listo! Te redirigimos a WhatsApp.</p>}

            <button
              type="submit"
              className="w-full bg-gold-gradient text-primary py-4 text-xs uppercase tracking-luxury rounded-sm hover:opacity-90 transition"
            >
              Enviar a WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
