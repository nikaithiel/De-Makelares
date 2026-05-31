import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — De Makelares Alkmaar" },
      { name: "description", content: "Neem contact op met De Makelares — uw makelaar in Alkmaar en omstreken." },
      { property: "og:title", content: "Contact — De Makelares" },
      { property: "og:description", content: "Neem contact op met onze makelaars in Alkmaar." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title={<>Laten we kennis<br/>maken.</>}
        subtitle="Een kopje koffie op kantoor of bij u thuis — vrijblijvend en altijd persoonlijk."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {[
              { icon: MapPin, t: "Kantoor", d: "Langestraat 12, 1811 AB Alkmaar" },
              { icon: Phone, t: "Telefoon", d: "+31 (0)72 123 4567" },
              { icon: Mail, t: "E-mail", d: "hallo@demakelares.nl" },
              { icon: Clock, t: "Openingstijden", d: "Ma–Vr 09:00–17:30 · Za op afspraak" },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-5">
                <span className="shrink-0 p-2.5 rounded-full bg-cream border border-border text-gold"><Icon size={16} /></span>
                <div>
                  <div className="text-eyebrow text-muted-foreground">{t}</div>
                  <div className="mt-1 font-serif text-xl">{d}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 p-8 md:p-10 rounded-3xl bg-cream border border-border">
            {sent ? (
              <div className="py-12 text-center">
                <div className="font-serif text-3xl">Bericht ontvangen.</div>
                <p className="mt-3 text-foreground/75">We reageren binnen één werkdag.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Naam" />
                  <Field label="E-mail" type="email" />
                </div>
                <Field label="Telefoon" type="tel" required={false} />
                <div>
                  <label className="text-xs tracking-wide text-muted-foreground">Uw bericht</label>
                  <textarea rows={5} required className="mt-1.5 w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-gold transition" />
                </div>
                <button className="w-full px-7 py-4 rounded-full bg-foreground text-background text-sm hover:bg-gold hover:text-gold-foreground transition">
                  Verstuur bericht
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="aspect-[21/9] rounded-3xl overflow-hidden border border-border">
            <iframe
              title="Kaart Alkmaar"
              src="https://www.openstreetmap.org/export/embed.html?bbox=4.730%2C52.625%2C4.770%2C52.645&amp;layer=mapnik"
              className="w-full h-full grayscale"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, type = "text", required = true }: { label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs tracking-wide text-muted-foreground">{label}</label>
      <input type={type} required={required} className="mt-1.5 w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-gold transition" />
    </div>
  );
}
