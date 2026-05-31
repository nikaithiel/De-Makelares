import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/kopen", label: "Kopen" },
  { to: "/verkopen", label: "Verkopen" },
  { to: "/aanbod", label: "Aanbod" },
  { to: "/team", label: "Team" },
  { to: "/reviews", label: "Reviews" },
  { to: "/blog", label: "Inzichten" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-2xl tracking-tight text-foreground">De Makelares</span>
          <span className="text-eyebrow text-gold hidden sm:inline">Alkmaar</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {nav.slice(1, -1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm tracking-wide text-foreground/80 hover:text-foreground link-underline"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/waardebepaling"
            className="text-sm tracking-wide text-foreground/80 hover:text-foreground link-underline"
          >
            Gratis waardebepaling
          </Link>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-full bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors"
          >
            Contact
          </Link>
        </div>

        <button
          aria-label="Menu"
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-border animate-fade-in">
          <div className="px-6 py-6 flex flex-col gap-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="font-serif text-2xl text-foreground"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/waardebepaling"
              onClick={() => setOpen(false)}
              className="mt-2 px-5 py-3 text-center rounded-full bg-foreground text-background text-sm tracking-wide"
            >
              Gratis waardebepaling
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
