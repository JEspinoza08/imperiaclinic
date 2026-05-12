import { useEffect, useState } from "react";
import logo from "@/assets/logo.jpg";

const links = [
  { href: "#tratamientos", label: "Tratamientos" },
  { href: "#resultados", label: "Resultados" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-primary text-primary-foreground ${
        scrolled ? "shadow-elegant py-2" : "py-4"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="Imperia Medicina Estética" className="h-10 w-10 rounded-full object-cover ring-1 ring-gold" />
          <div className="leading-tight">
            <div className="font-display text-xl tracking-widest">IMPERIA</div>
            <div className="text-[10px] tracking-luxury text-gold uppercase">Medicina Estética</div>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-gold transition-colors tracking-wide uppercase text-xs">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacto"
          className="hidden md:inline-flex items-center bg-gold-gradient text-primary px-5 py-2.5 text-xs uppercase tracking-luxury hover:opacity-90 transition rounded-sm"
        >
          Reservar
        </a>

        <button
          aria-label="Menu"
          className="md:hidden text-primary-foreground"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-primary border-t border-gold/20 animate-fade-in">
          <ul className="px-6 py-4 space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-sm uppercase tracking-luxury hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="block bg-gold-gradient text-primary text-center py-3 text-xs uppercase tracking-luxury rounded-sm"
              >
                Reservar
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
