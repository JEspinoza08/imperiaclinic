import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground/80 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10 items-center">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Imperia" className="h-12 w-12 rounded-full ring-1 ring-gold object-cover" />
          <div>
            <div className="font-display text-xl tracking-widest">IMPERIA</div>
            <div className="text-[10px] tracking-luxury text-gold uppercase">Medicina Estética</div>
          </div>
        </div>

        <p className="text-xs text-center text-primary-foreground/60">
          © {new Date().getFullYear()} Imperia Clinic. Todos los derechos reservados.
        </p>

        <div className="flex md:justify-end gap-4 text-[10px] uppercase tracking-luxury">
          <a href="https://instagram.com/imperiaclinic" className="hover:text-gold">Instagram</a>
          <a href="https://wa.me/message/7BYP3ZNSSJZTA1" className="hover:text-gold">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
