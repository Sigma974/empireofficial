import { CtaPanel } from "@/components/cta-panel";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Guide débutant",
  description:
    "Guide débutant EMPIRE : commencer un jeu mafia navigateur, choisir une famille, comprendre le Respect, les clans, ressources, troupes, gangs et courrier.",
  path: "/guide",
});

const guideSteps = [
  {
    title: "Comment commencer",
    text: "Crée ton compte, observe le serveur et lis les premières informations publiques avant de t'engager. EMPIRE est un persistent browser game : la situation évolue même quand tu n'es pas connecté.",
  },
  {
    title: "Choisir une famille",
    text: "Une famille influence ton style de jeu, tes futures spécialisations et la manière dont les autres joueurs interprètent tes décisions. Choisis une identité autant qu'un bonus.",
  },
  {
    title: "Comprendre le Respect",
    text: "Le Respect mesure ta place sociale : victoires, loyauté, négociations, défense du clan et actions mémorables peuvent compter davantage qu'une puissance brute isolée.",
  },
  {
    title: "Comprendre les clans",
    text: "Un clan organise plusieurs joueurs autour d'objectifs communs. Il sert à protéger, attaquer, négocier, coordonner les ressources et construire une réputation collective.",
  },
  {
    title: "Produire des ressources",
    text: "La gestion criminelle commence par des ressources fiables : nourriture, énergie, revenus et stocks permettent de préparer troupes, défense et opérations.",
  },
  {
    title: "Recruter des troupes",
    text: "Les troupes représentent ton bras armé. Recrute prudemment, surveille l'entretien et garde toujours une marge pour défendre ton territoire.",
  },
  {
    title: "Attaquer des gangs",
    text: "Les gangs neutres servent de première cible PvE. Ils permettent de tester tes troupes, récupérer des ressources et apprendre le rythme des combats.",
  },
  {
    title: "Survivre aux attaques",
    text: "Ne stocke pas sans protection, surveille tes messages, coordonne-toi avec ton clan et transforme chaque attaque subie en information exploitable.",
  },
  {
    title: "Utiliser le courrier",
    text: "Le courrier est un outil stratégique. Une phrase peut éviter une guerre, déclencher une vendetta ou prouver qu'un rival ment à tout le serveur.",
  },
];

export default function GuidePage() {
  return (
    <main>
      <PageHero
        eyebrow="Guide débutant"
        title="Commencer dans un monde où tout se sait."
        description="Ce guide explique les bases d'EMPIRE pour les nouveaux joueurs : famille, Respect, clans, ressources, troupes, gangs, défense et diplomatie."
      />
      <section className="py-16">
        <div className="container grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guideSteps.map((step) => (
            <article key={step.title} className="panel p-7">
              <h2 className="text-2xl font-bold text-[#f4ecd8]">{step.title}</h2>
              <p className="font-sans mt-4 text-sm leading-7 text-[#c9bea4]">{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaPanel />
    </main>
  );
}
