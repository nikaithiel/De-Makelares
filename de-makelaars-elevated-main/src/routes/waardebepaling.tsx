import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import hero from "@/assets/hero-home.jpg";

export const Route = createFileRoute("/waardebepaling")({
  head: () => ({
    meta: [
      { title: "Gratis waardebepaling — De Makelares Alkmaar" },
      { name: "description", content: "Vraag een vrijblijvende en eerlijke waardebepaling van uw woning door een NVM-makelaar in Alkmaar." },
      { property: "og:title", content: "Gratis waardebepaling — De Makelares" },
      { property: "og:description", content: "Vrijblijvend, eerlijk en onderbouwd." },
    ],
  }),
  component: ValuationPage,
});

function ValuationPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={hero} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-warm" />
        </div>
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <div className="text-eyebrow text-gold">Gratis waardebepaling</div>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl">Ontdek wat uw huis vandaag waard is.</h1>
            <p className="mt-6 text-foreground/80 leading-relaxed text-lg max-w-md">
              Een vrijblijvend bezoek bij u thuis, een eerlijke waardering en concrete adviezen — kosteloos, zonder verplichting.
            </p>
            <ul className="mt-10 space-y-4">
              {[
                "Persoonlijk gesprek bij u thuis",
                "Onderbouwde waarde-indicatie",
                "Concrete adviezen om uw woning klaar te stomen",
                "Geen kosten, geen verplichtingen",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-foreground/85">
                  <span className="p-1 rounded-full bg-gold/20 text-gold"><Check size={14} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-3xl p-8 md:p-10 shadow-elegant">
            {sent ? (
              <div className="text-center py-12">
                <div className="font-serif text-3xl">Bedankt.</div>
                <p className="mt-4 text-foreground/75">We nemen binnen één werkdag persoonlijk contact met u op.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-5"
              >
                <div className="text-eyebrow text-gold">Plan uw afspraak</div>
                <h2 className="font-serif text-3xl">Een eerlijke waardering, vrijblijvend.</h2>

                {[
                  { label: "Naam", type: "text" },
                  { label: "E-mail", type: "email" },
                  { label: "Telefoon", type: "tel" },
                  { label: "Adres van uw woning", type: "text" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="text-xs tracking-wide text-muted-foreground">{f.label}</label>
                    <input required type={f.type} className="mt-1.5 w-full px-4 py-3 rounded-xl border border-border bg-background/70 outline-none focus:border-gold transition" />
                  </div>
                ))}
                <div>
                  <label className="text-xs tracking-wide text-muted-foreground">Toelichting (optioneel)</label>
                  <textarea rows={3} className="mt-1.5 w-full px-4 py-3 rounded-xl border border-border bg-background/70 outline-none focus:border-gold transition" />
                </div>
                <button className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-foreground text-background text-sm hover:bg-gold hover:text-gold-foreground transition">
                  Plan afspraak <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
