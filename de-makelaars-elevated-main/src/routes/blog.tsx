import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ArrowRight } from "lucide-react";
import alkmaar from "@/assets/alkmaar.jpg";
import l1 from "@/assets/listing-1.jpg";
import l2 from "@/assets/listing-2.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Marktinzichten & blog — De Makelares" },
      { name: "description", content: "Inzichten in de woningmarkt van Alkmaar en omstreken, en praktische tips voor kopers en verkopers." },
      { property: "og:title", content: "Marktinzichten — De Makelares" },
      { property: "og:description", content: "Inzichten in de woningmarkt en praktische tips." },
    ],
  }),
  component: BlogPage,
});

const posts = [
  { img: alkmaar, cat: "Marktanalyse", t: "Alkmaar in Q1: prijzen stabiliseren, vraag stijgt", d: "Een verdiepende blik op de cijfers achter de Alkmaarse woningmarkt." },
  { img: l1, cat: "Verkopen", t: "5 stylingtips die uw vraagprijs verhogen", d: "Met deze kleine ingrepen maakt u indruk vanaf de eerste foto." },
  { img: l2, cat: "Kopen", t: "Het echte verschil tussen vraag- en biedprijs", d: "Wat u écht moet weten voordat u een bod uitbrengt." },
];

function BlogPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Marktinzichten"
        title={<>Lezen tussen<br/>de regels van de markt.</>}
        subtitle="Verhalen, analyses en praktische adviezen — geschreven vanuit de praktijk in Alkmaar."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((p, i) => (
            <Link to="/blog" key={i} className="group">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl hover-zoom bg-secondary">
                <img src={p.img} alt={p.t} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="pt-6">
                <div className="text-eyebrow text-gold">{p.cat}</div>
                <h3 className="mt-3 font-serif text-2xl leading-snug">{p.t}</h3>
                <p className="mt-3 text-foreground/70 leading-relaxed">{p.d}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm link-underline">
                  Lees verder <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
