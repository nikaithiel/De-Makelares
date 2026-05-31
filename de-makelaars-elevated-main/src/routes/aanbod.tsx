import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ListingCard } from "@/components/ListingCard";
import { listings } from "@/lib/listings";
import { useState } from "react";
import { Search } from "lucide-react";

export const Route = createFileRoute("/aanbod")({
  head: () => ({
    meta: [
      { title: "Aanbod — Woningen in Alkmaar | De Makelares" },
      { name: "description", content: "Het actuele woningaanbod van De Makelares in Alkmaar en omstreken." },
      { property: "og:title", content: "Woningaanbod — De Makelares" },
      { property: "og:description", content: "Het actuele aanbod in Alkmaar en omstreken." },
    ],
  }),
  component: ListingsPage,
});

function ListingsPage() {
  const [q, setQ] = useState("");
  const [max, setMax] = useState(0);
  const filtered = listings.filter((l) => {
    const match = (l.city + " " + l.title + " " + l.address).toLowerCase().includes(q.toLowerCase());
    const priceOk = max === 0 || l.price <= max;
    return match && priceOk;
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Aanbod"
        title={<>Woningen om<br/>verliefd op te worden.</>}
        subtitle="Een zorgvuldig samengestelde selectie van huizen in Alkmaar en omstreken."
      />

      <section className="py-12 border-y border-border bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col md:flex-row gap-3">
          <label className="flex-1 flex items-center gap-3 px-5 py-3.5 rounded-full bg-background border border-border">
            <Search size={16} className="text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="bg-transparent outline-none text-sm w-full"
              placeholder="Zoek op plaats, straat of type"
            />
          </label>
          <select
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
            className="px-5 py-3.5 rounded-full bg-background border border-border text-sm"
          >
            <option value={0}>Alle prijzen</option>
            <option value={600000}>Tot € 600.000</option>
            <option value={900000}>Tot € 900.000</option>
            <option value={1500000}>Tot € 1.500.000</option>
          </select>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 text-sm text-muted-foreground">{filtered.length} woningen</div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
