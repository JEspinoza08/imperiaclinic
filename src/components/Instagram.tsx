import facial from "@/assets/facial.jpg";
import corporal from "@/assets/corporal.jpg";
import laser from "@/assets/laser.jpg";
import doctora from "@/assets/doctora.jpg";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";

const posts = [facial, corporal, laser, doctora, before, after];

export function Instagram() {
  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-gold tracking-luxury text-xs uppercase mb-4">Instagram</p>
          <h2 className="font-display text-4xl md:text-5xl mb-3">@imperiaclinic</h2>
          <a
            href="https://instagram.com/imperiaclinic"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground hover:text-gold transition"
          >
            Síguenos · 368 seguidores
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {posts.map((p, i) => (
            <a
              key={i}
              href="https://instagram.com/imperiaclinic"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm"
            >
              <img src={p} alt={`Imperia post ${i + 1}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
