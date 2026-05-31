import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Het team — De Makelares Alkmaar" },
      { name: "description", content: "Maak kennis met het team van De Makelares — drie vrouwen die de Alkmaarse markt door en door kennen." },
      { property: "og:title", content: "Het team — De Makelares" },
      { property: "og:description", content: "Maak kennis met het team van De Makelares." },
    ],
  }),
  component: TeamPage,
});

const team = [
  { img: team1, name: "Eline van Dijk", role: "Oprichter & NVM-makelaar", bio: "Met 14 jaar ervaring in de Alkmaarse markt leidt Eline elke verkoop met scherp inzicht en kalme overtuiging." },
  { img: team2, name: "Floor Hendriks", role: "Aankoopmakelaar", bio: "Floor onderhandelt vanuit rust en data — en weet als geen ander wanneer een huis écht klopt." },
  { img: team3, name: "Iris Mulder", role: "Marketing & styling", bio: "Iris vertaalt elke woning in een verhaal dat de juiste koper raakt — visueel en redactioneel." },
];

function TeamPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Het team"
        title={<>De mensen achter<br/>De Makelares.</>}
        subtitle="Drie vrouwen met één missie: persoonlijke makelaardij op het hoogste niveau, in en om Alkmaar."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-3 gap-12">
          {team.map((m) => (
            <article key={m.name}>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl hover-zoom bg-secondary">
                <img src={m.img} alt={m.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="pt-6">
                <h3 className="font-serif text-3xl">{m.name}</h3>
                <div className="text-eyebrow text-gold mt-2">{m.role}</div>
                <p className="mt-5 text-foreground/75 leading-relaxed">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
