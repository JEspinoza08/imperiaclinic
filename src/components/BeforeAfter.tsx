import { useRef, useState } from "react";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <section id="resultados" className="py-24 md:py-32 bg-secondary/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <p className="text-gold tracking-luxury text-xs uppercase mb-4">Antes & Después</p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Resultados que hablan por sí solos</h2>
          <p className="text-muted-foreground">
            Desliza para descubrir la transformación. Cada paciente, una historia única.
          </p>
        </div>

        <div
          ref={ref}
          className="relative w-full aspect-[4/3] md:aspect-[16/10] max-w-4xl mx-auto rounded-sm overflow-hidden shadow-elegant select-none cursor-ew-resize"
          onMouseMove={(e) => e.buttons === 1 && onMove(e.clientX)}
          onTouchMove={(e) => onMove(e.touches[0].clientX)}
        >
          <img src={after} alt="Después" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img
              src={before}
              alt="Antes"
              loading="lazy"
              className="absolute inset-0 h-full object-cover"
              style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }}
            />
          </div>

          <div className="absolute top-4 left-4 bg-primary/80 text-primary-foreground text-[10px] uppercase tracking-luxury px-3 py-1.5 rounded-sm">
            Antes
          </div>
          <div className="absolute top-4 right-4 bg-gold-gradient text-primary text-[10px] uppercase tracking-luxury px-3 py-1.5 rounded-sm">
            Después
          </div>

          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-elegant pointer-events-none"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-elegant">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
              </svg>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            aria-label="Comparador antes y después"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            { name: "Camila R.", text: "Mi piel nunca se vio tan radiante. La atención y profesionalismo en Imperia es de otro nivel." },
            { name: "Lucía M.", text: "Resultados naturales y elegantes. Me siento más segura cada día. Recomiendo 100%." },
            { name: "Andrea P.", text: "Desde la evaluación hasta el seguimiento, todo fue impecable. Encontré mi clínica de confianza." },
          ].map((t) => (
            <blockquote key={t.name} className="bg-card p-8 rounded-sm shadow-soft">
              <div className="text-gold mb-3 tracking-widest">★★★★★</div>
              <p className="text-sm text-muted-foreground italic mb-4">"{t.text}"</p>
              <footer className="text-xs uppercase tracking-luxury text-primary">— {t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
