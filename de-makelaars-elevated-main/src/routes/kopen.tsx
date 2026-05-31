import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ArrowRight, Compass, Heart, Key } from "lucide-react";

export const Route = createFileRoute("/kopen")({
  head: () => ({
    meta: [
      { title: "Een huis kopen — De Makelares Alkmaar" },
      { name: "description", content: "Persoonlijke aankoopbegeleiding in Alkmaar en omstreken. Vind het huis dat past bij uw leven." },
      { property: "og:title", content: "Een huis kopen — De Makelares" },
      { property: "og:description", content: "Persoonlijke aankoopbegeleiding in Alkmaar en omstreken." },
    ],
  }),
  component: BuyPage,
});

function BuyPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Aankoopbegeleiding"
        title={<>Het juiste huis<br/>vinden begint hier.</>}
        subtitle="Wij zoeken niet alleen een woning — wij vinden het thuis dat past bij wie u bent, nu en over tien jaar."
      >
        <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-foreground text-background text-sm hover:bg-gold hover:text-gold-foreground transition">
          Plan kennismaking <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid md:grid-cols-3 gap-8">
          {[
            { icon: Compass, t: "Zoekprofiel op maat", d: "We brengen samen in kaart wat écht belangrijk is — verder dan alleen vierkante meters." },
            { icon: Heart, t: "Voorbezichtigingen", d: "Toegang tot woningen vóór ze online komen, dankzij ons netwerk in Alkmaar." },
            { icon: Key, t: "Onderhandeling", d: "Een scherpe strategie en kalme uitvoering — wij regelen het, u tekent met vertrouwen." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="p-10 rounded-3xl border border-border bg-cream">
              <Icon className="text-gold" size={22} />
              <h3 className="mt-6 font-serif text-2xl">{t}</h3>
              <p className="mt-3 text-foreground/70 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-charcoal text-background">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <div className="text-eyebrow text-gold">Onze werkwijze</div>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">Vier stappen naar uw nieuwe sleutel.</h2>
          <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {[
              ["01", "Kennismaking", "Een rustig gesprek over uw wensen en mogelijkheden."],
              ["02", "Zoeken", "We selecteren, plannen en bezichtigen mét u."],
              ["03", "Onderhandelen", "Strategie, voorwaarden en een sterk bod."],
              ["04", "Overdracht", "Begeleiding tot bij de notaris."],
            ].map(([n, t, d]) => (
              <li key={n}>
                <div className="text-eyebrow text-gold">{n}</div>
                <div className="mt-3 font-serif text-2xl">{t}</div>
                <p className="mt-2 text-background/70 text-sm leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </SiteLayout>
  );
}
