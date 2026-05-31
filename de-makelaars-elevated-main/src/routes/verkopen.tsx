import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ArrowRight, Camera, LineChart, Sparkles } from "lucide-react";
import listing2 from "@/assets/listing-2.jpg";

export const Route = createFileRoute("/verkopen")({
  head: () => ({
    meta: [
      { title: "Uw huis verkopen — De Makelares Alkmaar" },
      { name: "description", content: "Een onderscheidende presentatie en slimme strategie voor de verkoop van uw woning." },
      { property: "og:title", content: "Uw huis verkopen — De Makelares" },
      { property: "og:description", content: "Een onderscheidende presentatie en slimme strategie." },
    ],
  }),
  component: SellPage,
});

function SellPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Verkoopbegeleiding"
        title={<>Verkocht met<br/>oog voor uw verhaal.</>}
        subtitle="Uw woning verdient meer dan een advertentie. Een doordachte campagne, professionele beelden en een prijsstrategie die werkt."
      >
        <Link to="/waardebepaling" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-foreground text-background text-sm hover:bg-gold hover:text-gold-foreground transition">
          Vraag gratis waardebepaling <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden hover-zoom">
            <img src={listing2} alt="Interieur" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="text-eyebrow text-gold">Wat u krijgt</div>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">Een presentatie die opvalt.</h2>
            <ul className="mt-10 space-y-6">
              {[
                { icon: Sparkles, t: "Styling-advies", d: "We bereiden uw huis voor met praktische, smaakvolle adviezen." },
                { icon: Camera, t: "Professionele fotografie", d: "Architectuurfotografie, plattegronden en optioneel video & drone." },
                { icon: LineChart, t: "Strategische marketing", d: "Online, social en ons netwerk — afgestemd op úw kopers." },
              ].map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-5">
                  <span className="shrink-0 mt-1 p-2 rounded-full bg-cream border border-border">
                    <Icon size={16} className="text-gold" />
                  </span>
                  <div>
                    <div className="font-serif text-xl">{t}</div>
                    <p className="text-foreground/70 mt-1 leading-relaxed">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream border-y border-border">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid sm:grid-cols-3 gap-10 text-center">
          {[
            { k: "+11%", v: "gemiddeld boven vraagprijs" },
            { k: "14 dagen", v: "gemiddelde verkooptijd" },
            { k: "98%", v: "van woningen verkocht" },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-serif text-5xl text-foreground">{s.k}</div>
              <div className="text-eyebrow text-muted-foreground mt-2">{s.v}</div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
