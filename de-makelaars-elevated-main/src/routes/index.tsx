import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ListingCard } from "@/components/ListingCard";
import { listings } from "@/lib/listings";
import { Search, MapPin, Award, Star, ArrowRight, Quote } from "lucide-react";
import hero from "@/assets/hero-home.jpg";
import alkmaar from "@/assets/alkmaar.jpg";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import listing2 from "@/assets/listing-2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "De Makelares — Premium makelaardij in Alkmaar" },
      { name: "description", content: "Persoonlijke begeleiding bij verkoop, aankoop en waardering van uw woning. NVM-makelaar in Alkmaar." },
      { property: "og:title", content: "De Makelares — Premium makelaardij in Alkmaar" },
      { property: "og:description", content: "Persoonlijke begeleiding bij verkoop, aankoop en waardering van uw woning." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative h-screen min-h-[720px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="Luxueuze woning in Alkmaar" className="h-full w-full object-cover animate-ken-burns" />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-charcoal/20" />
        </div>

        <div className="relative h-full mx-auto max-w-7xl px-6 lg:px-10 flex flex-col justify-end pb-20 lg:pb-28">
          <div className="text-eyebrow text-background/80 animate-fade-in">De Makelares · Alkmaar · sinds 2012</div>
          <h1 className="mt-5 font-serif text-[44px] leading-[1.02] md:text-7xl lg:text-[88px] text-background max-w-4xl animate-fade-up delay-100">
            Uw woning verdient<br />de juiste <em className="text-gold not-italic">strategie</em>.
          </h1>
          <p className="mt-6 max-w-xl text-background/85 text-base md:text-lg leading-relaxed animate-fade-up delay-200">
            Persoonlijke begeleiding, lokale expertise en een aanpak die past bij u en uw huis — van eerste kennismaking tot de overdracht bij de notaris.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-300">
            <Link
              to="/waardebepaling"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-background text-foreground text-sm tracking-wide hover:bg-gold hover:text-gold-foreground transition-all duration-500"
            >
              Plan een gratis waardebepaling
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/aanbod"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass-dark text-background text-sm tracking-wide hover:bg-background/15 transition-all duration-500"
            >
              Bekijk het aanbod
            </Link>
          </div>
        </div>

        {/* Search */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-6 lg:bottom-10 w-[min(100%-2rem,860px)] animate-fade-up delay-500">
          <div className="glass rounded-2xl shadow-elegant p-2 grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_auto] gap-2">
            <label className="flex items-center gap-3 px-4 py-3 rounded-xl bg-background/60">
              <MapPin size={16} className="text-muted-foreground" />
              <input className="bg-transparent outline-none text-sm w-full placeholder:text-muted-foreground" placeholder="Plaats of wijk" />
            </label>
            <select className="px-4 py-3 rounded-xl bg-background/60 text-sm text-foreground outline-none">
              <option>Type woning</option>
              <option>Appartement</option>
              <option>Eengezinswoning</option>
              <option>Villa</option>
            </select>
            <select className="px-4 py-3 rounded-xl bg-background/60 text-sm text-foreground outline-none">
              <option>Max. prijs</option>
              <option>€ 500.000</option>
              <option>€ 750.000</option>
              <option>€ 1.000.000+</option>
            </select>
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-foreground text-background text-sm tracking-wide hover:bg-gold hover:text-gold-foreground transition">
              <Search size={15} /> Zoeken
            </button>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="border-y border-border bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          {[
            { k: "NVM", v: "Aangesloten makelaar" },
            { k: "12+", v: "Jaar in Alkmaar" },
            { k: "9,4", v: "Klantbeoordeling" },
            { k: "480+", v: "Tevreden gezinnen" },
          ].map((t) => (
            <div key={t.k} className="text-center md:text-left md:border-l md:first:border-l-0 md:pl-6">
              <div className="font-serif text-3xl md:text-4xl text-foreground">{t.k}</div>
              <div className="text-eyebrow text-muted-foreground mt-1">{t.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-eyebrow text-gold">Onze filosofie</div>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl text-foreground">
              Geen standaard makelaar.<br />Een persoonlijke begeleider.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-3">
            <p className="text-lg leading-relaxed text-foreground/80">
              Bij De Makelares geloven we dat een huis verkopen of kopen een persoonlijke reis is — geen transactie. We luisteren eerst, adviseren scherp en presenteren uw woning met de zorg die zij verdient.
            </p>
            <p className="mt-5 text-foreground/70 leading-relaxed">
              Ons kantoor in het centrum van Alkmaar werkt met een klein, toegewijd team. Daardoor heeft u altijd één vast aanspreekpunt die uw huis, uw wijk en uw wensen door en door kent.
            </p>
            <Link to="/team" className="mt-8 inline-flex items-center gap-2 link-underline text-sm tracking-wide">
              Leer ons team kennen <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="py-20 bg-gradient-warm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-eyebrow text-gold">Uitgelicht</div>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">Onlangs in de etalage</h2>
            </div>
            <Link to="/aanbod" className="hidden sm:inline-flex items-center gap-2 link-underline text-sm">
              Bekijk volledige aanbod <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {listings.slice(0, 3).map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-3 gap-8">
          {[
            { num: "01", title: "Verkopen", text: "Een onderscheidende presentatie, slimme prijsstrategie en een soepele begeleiding tot de sleuteloverdracht.", to: "/verkopen" },
            { num: "02", title: "Kopen", text: "We zoeken niet alleen een huis — we vinden het huis dat past bij uw leven, nu en over tien jaar.", to: "/kopen" },
            { num: "03", title: "Waardebepaling", text: "Een eerlijke, onderbouwde waardering door een NVM-makelaar die de Alkmaarse markt kent.", to: "/waardebepaling" },
          ].map((s) => (
            <Link
              key={s.num}
              to={s.to}
              className="group relative p-10 rounded-3xl bg-cream border border-border hover:shadow-elegant transition-all duration-500"
            >
              <div className="text-eyebrow text-gold">{s.num}</div>
              <h3 className="mt-6 font-serif text-3xl text-foreground">{s.title}</h3>
              <p className="mt-4 text-foreground/70 leading-relaxed">{s.text}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm tracking-wide text-foreground">
                Meer informatie <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* BEFORE/AFTER */}
      <section className="py-28 bg-charcoal text-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[3/4]">
              <img src={listing2} alt="Voor" loading="lazy" className="h-full w-full object-cover grayscale" />
              <div className="text-eyebrow text-background/60 mt-3">Voor</div>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[3/4] mt-12">
              <img src={listing2} alt="Na" loading="lazy" className="h-full w-full object-cover" />
              <div className="text-eyebrow text-gold mt-3">Verkocht in 9 dagen</div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-eyebrow text-gold">Resultaten</div>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Verkocht boven<br />de vraagprijs.
            </h2>
            <p className="mt-6 text-background/75 leading-relaxed max-w-lg">
              Met een styling-advies op maat, professionele fotografie en een doordachte campagne realiseren we structureel resultaten boven de vraagprijs — vaak binnen twee weken.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { k: "+11%", v: "Boven vraagprijs" },
                { k: "14 dgn", v: "Gem. verkooptijd" },
                { k: "98%", v: "Verkocht" },
              ].map((t) => (
                <div key={t.k}>
                  <div className="font-serif text-3xl text-background">{t.k}</div>
                  <div className="text-eyebrow text-background/60 mt-1">{t.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="text-center">
            <div className="text-eyebrow text-gold">Wat klanten zeggen</div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Vertrouwen verdiend, niet beloofd.</h2>
          </div>
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              { q: "Een ongekend persoonlijke aanpak. Ons huis was binnen elf dagen verkocht boven de vraagprijs.", n: "Familie Van der Velde", r: "Verkoop, Bergerhof" },
              { q: "Eerlijk advies, geen verkooppraatjes. We voelden ons écht gehoord — en dat verschil voel je.", n: "Sanne & Mark", r: "Aankoop, Alkmaar Centrum" },
              { q: "De waardering was scherp en onderbouwd. Geen lege beloftes, wel duidelijke resultaten.", n: "Linda de Boer", r: "Waardebepaling" },
            ].map((t, i) => (
              <figure key={i} className="p-8 rounded-3xl bg-cream border border-border">
                <Quote className="text-gold" size={22} />
                <blockquote className="mt-5 font-serif text-xl leading-relaxed text-foreground">"{t.q}"</blockquote>
                <figcaption className="mt-6 pt-6 border-t border-border">
                  <div className="text-sm text-foreground">{t.n}</div>
                  <div className="text-eyebrow text-muted-foreground mt-1">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
            </div>
            <span>9,4 / 10 — gemiddeld op basis van 312 reviews</span>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-28 bg-gradient-warm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="text-eyebrow text-gold">Het team</div>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl">Kleine club. Grote toewijding.</h2>
            </div>
            <p className="lg:col-span-5 text-muted-foreground leading-relaxed">
              Drie vrouwen die de Alkmaarse markt op hun duimpje kennen. Bij ons werkt geen team van anonieme tussenpersonen — u krijgt rechtstreeks de mensen die hun naam aan uw verkoop verbinden.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: team1, name: "Eline van Dijk", role: "Oprichter & NVM-makelaar" },
              { img: team2, name: "Floor Hendriks", role: "Aankoopmakelaar" },
              { img: team3, name: "Iris Mulder", role: "Marketing & styling" },
            ].map((m) => (
              <div key={m.name} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl hover-zoom bg-secondary">
                  <img src={m.img} alt={m.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="pt-5">
                  <h3 className="font-serif text-2xl">{m.name}</h3>
                  <div className="text-eyebrow text-muted-foreground mt-1">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALKMAAR / LOCATION */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden hover-zoom">
            <img src={alkmaar} alt="Alkmaar" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div>
            <div className="text-eyebrow text-gold">Onze stad</div>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">Geworteld in Alkmaar.</h2>
            <p className="mt-6 text-foreground/75 leading-relaxed">
              Van de grachten in het centrum tot de villawijken aan de rand — wij kennen de straten, de scholen, de verborgen pareltjes. Die lokale kennis vertaalt zich in scherpere prijsadviezen en kopers die écht passen bij uw woning.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 max-w-md">
              {["Alkmaar", "Heiloo", "Bergen", "Heerhugowaard", "Castricum", "Egmond"].map((c) => (
                <div key={c} className="flex items-center gap-3 text-sm">
                  <Award size={14} className="text-gold" /> {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-3xl bg-charcoal text-background p-12 md:p-20 text-center">
            <div className="text-eyebrow text-gold">Eerste stap</div>
            <h2 className="mt-5 font-serif text-4xl md:text-6xl max-w-3xl mx-auto">
              Benieuwd wat uw woning vandaag waard is?
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-background/75 leading-relaxed">
              Een vrijblijvend gesprek bij u thuis, een eerlijke waardering en concrete adviezen — kosteloos, zonder verplichtingen.
            </p>
            <Link
              to="/waardebepaling"
              className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-background text-foreground text-sm tracking-wide hover:bg-gold hover:text-gold-foreground transition"
            >
              Plan een waardebepaling <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
