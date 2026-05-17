import { CtaPanel } from "@/components/cta-panel";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Communauté",
  description:
    "Rejoindre la communauté EMPIRE : Discord, histoires de guerre, screenshots, bugs, idées et suivi des patch notes.",
  path: "/community",
});

const actions = [
  "Rejoindre Discord dès l'ouverture publique",
  "Partager une histoire de guerre ou de trahison",
  "Poster un screenshot de clan, de courrier ou de victoire",
  "Signaler un bug avec contexte serveur",
  "Proposer une idée de système, famille, guide ou wiki",
  "Suivre les patch notes et les devlogs",
];

export default function CommunityPage() {
  return (
    <main>
      <PageHero
        eyebrow="Communauté"
        title="Un serveur mafieux vit par ceux qui racontent."
        description="La communauté d'EMPIRE servira à recruter les premiers joueurs, recueillir les récits de guerre et transformer les retours en décisions de développement."
      />
      <section className="py-16">
        <div className="container grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {actions.map((action) => (
            <article key={action} className="panel p-7">
              <h2 className="text-2xl font-bold text-[#f4ecd8]">{action}</h2>
              <p className="font-sans mt-4 text-sm leading-7 text-[#c9bea4]">
                Ce canal sera relié aux outils communautaires officiels au moment de l'ouverture des premiers tests publics.
              </p>
            </article>
          ))}
        </div>
      </section>
      <CtaPanel />
    </main>
  );
}
