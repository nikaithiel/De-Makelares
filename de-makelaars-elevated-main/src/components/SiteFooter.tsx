import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Linkedin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-background mt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 grid lg:grid-cols-4 gap-12">
        <div className="lg:col-span-2">
          <div className="font-serif text-3xl">De Makelares</div>
          <p className="mt-5 max-w-sm text-background/70 leading-relaxed text-sm">
            Persoonlijke begeleiding bij het verkopen, kopen en waarderen van uw woning in Alkmaar en omstreken.
          </p>
          <div className="mt-8 flex gap-4 text-background/80">
            <a aria-label="Instagram" href="#" className="p-2 rounded-full border border-background/20 hover:bg-background/10 transition"><Instagram size={16} /></a>
            <a aria-label="Facebook" href="#" className="p-2 rounded-full border border-background/20 hover:bg-background/10 transition"><Facebook size={16} /></a>
            <a aria-label="LinkedIn" href="#" className="p-2 rounded-full border border-background/20 hover:bg-background/10 transition"><Linkedin size={16} /></a>
          </div>
        </div>

        <div>
          <div className="text-eyebrow text-gold mb-5">Navigatie</div>
          <ul className="space-y-3 text-sm text-background/80">
            <li><Link to="/kopen" className="hover:text-background">Een huis kopen</Link></li>
            <li><Link to="/verkopen" className="hover:text-background">Uw huis verkopen</Link></li>
            <li><Link to="/aanbod" className="hover:text-background">Aanbod</Link></li>
            <li><Link to="/waardebepaling" className="hover:text-background">Gratis waardebepaling</Link></li>
            <li><Link to="/team" className="hover:text-background">Het team</Link></li>
            <li><Link to="/blog" className="hover:text-background">Marktinzichten</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-eyebrow text-gold mb-5">Kantoor</div>
          <address className="not-italic text-sm text-background/80 space-y-2 leading-relaxed">
            <div>Langestraat 12</div>
            <div>1811 AB Alkmaar</div>
            <div className="pt-2">+31 (0)72 123 4567</div>
            <div>hallo@demakelares.nl</div>
          </address>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between text-xs text-background/50">
          <div>© {new Date().getFullYear()} De Makelares. Aangesloten bij NVM.</div>
          <div className="flex gap-6 mt-3 sm:mt-0">
            <a href="#" className="hover:text-background">Privacy</a>
            <a href="#" className="hover:text-background">Cookies</a>
            <a href="#" className="hover:text-background">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
