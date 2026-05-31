import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Star, Quote } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews & succesverhalen — De Makelares" },
      { name: "description", content: "Lees ervaringen van klanten die hun woning verkochten of kochten met De Makelares." },
      { property: "og:title", content: "Reviews — De Makelares" },
      { property: "og:description", content: "Ervaringen van onze klanten." },
    ],
  }),
  component: ReviewsPage,
});

const reviews = [
  { n: "Familie Van der Velde", r: "Verkoop · Bergerhof", q: "Een ongekend persoonlijke aanpak. Ons huis was binnen elf dagen verkocht boven de vraagprijs.", s: 5 },
  { n: "Sanne & Mark", r: "Aankoop · Alkmaar Centrum", q: "Eerlijk advies, geen verkooppraatjes. We voelden ons écht gehoord — en dat verschil voel je.", s: 5 },
  { n: "Linda de Boer", r: "Waardebepaling", q: "Scherp en onderbouwd. Geen lege beloftes, wel een eerlijke waardering.", s: 5 },
  { n: "Joris & Anouk", r: "Verkoop · Bergen", q: "De fotografie en styling tilden ons huis naar een ander niveau. Bezichtigingen volop.", s: 5 },
  { n: "Margreet Pieters", r: "Aankoop · Heiloo", q: "Floor had door wat ik écht zocht — sneller dan ikzelf wist. Top begeleiding.", s: 5 },
  { n: "Bas en Renée", r: "Verkoop · Alkmaar", q: "Vanaf het eerste gesprek voelde het goed. Resultaat: boven de vraagprijs in twee weken.", s: 5 },
];

function ReviewsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Reviews"
        title={<>Vertrouwen, in<br/>de woorden van anderen.</>}
        subtitle="9,4 / 10 — gemiddelde beoordeling op basis van 312 reviews."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <figure key={i} className="p-8 rounded-3xl bg-cream border border-border">
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: r.s }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
              </div>
              <Quote className="text-gold mt-4" size={20} />
              <blockquote className="mt-4 font-serif text-xl leading-relaxed text-foreground">"{r.q}"</blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <div className="text-sm">{r.n}</div>
                <div className="text-eyebrow text-muted-foreground mt-1">{r.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
