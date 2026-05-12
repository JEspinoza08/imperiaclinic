import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Treatments } from "@/components/Treatments";
import { BeforeAfter } from "@/components/BeforeAfter";
import { About } from "@/components/About";
import { Instagram } from "@/components/Instagram";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function App() {
  return (
    <main id="top" className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Treatments />
      <BeforeAfter />
      <About />
      <Instagram />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
