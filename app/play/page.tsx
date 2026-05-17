import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Jouer",
  description: "Future page /play destinée à héberger le client web du browser MMO mafia EMPIRE.",
  path: "/play",
});

export default function PlayPage() {
  return (
    <main>
      <PageHero
        eyebrow="Bientôt"
        title="Le jeu sera hébergé ici."
        description="/play est réservé au futur client EMPIRE : auth, session joueur, monde persistant, leaderboard public et accès serveur."
      />
      <section className="py-16">
        <div className="container panel max-w-3xl p-8">
          <h2 className="text-3xl font-bold text-[#f4ecd8]">Intégration prévue</h2>
          <p className="font-sans mt-4 text-base leading-7 text-[#d8ccb1]">
            Cette route pourra accueillir le jeu sans transformer le site en application fermée. Les pages publiques resteront indexables pour le SEO, les guides, le wiki, les patch notes, les profils publics et l'historique du serveur.
          </p>
        </div>
      </section>
    </main>
  );
}
