import { CtaPanel } from "@/components/cta-panel";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Manifeste",
  description:
    "Le manifeste d'EMPIRE : un MMO mafieux persistant où Respect, stratégie, loyauté, trahison et réputation comptent plus que la puissance brute.",
  path: "/manifesto",
});

const principles = [
  "Un monde mafieux devient intéressant quand les joueurs cherchent à devenir respectés, pas seulement à remplir une barre de progression.",
  "Les histoires les plus fortes ne sont pas écrites à l'avance. Elles sont créées par les promesses tenues, les courriers ignorés et les alliances brisées.",
  "Une guerre de familles doit émerger d'une tension réelle : territoire contesté, raid humiliant, dette, espionnage, trahison ou erreur de diplomatie.",
  "Le Respect doit peser plus lourd que la puissance brute, parce qu'un joueur fort mais isolé n'est pas forcément quelqu'un sur le serveur.",
  "EMPIRE valorise la stratégie, la loyauté, la trahison maîtrisée, la réputation et la mémoire collective.",
];

export default function ManifestoPage() {
  return (
    <main>
      <PageHero
        eyebrow="Vision"
        title="Le Respect avant la force brute."
        description="EMPIRE part d'une idée simple : dans un monde criminel persistant, gagner ne suffit pas. Il faut devenir quelqu'un dont le nom change les décisions des autres."
      />
      <section className="py-16">
        <div className="container max-w-4xl">
          <div className="font-sans space-y-7 text-lg leading-9 text-[#d8ccb1]">
            <p>
              Un MMO mafieux persistant ne doit pas se limiter à des attaques automatiques et à des classements froids. Il doit donner aux joueurs des raisons de parler, de s'observer, de se méfier, de négocier et de se souvenir.
            </p>
            <p>
              EMPIRE veut devenir un jeu navigateur guerre de familles où les clans ne sont pas de simples tags. Ils doivent porter une doctrine, une réputation, une histoire et parfois une faute que tout le serveur n'oubliera pas.
            </p>
            <p>
              La trahison n'est pas un gadget. La loyauté non plus. Ce sont des choix sociaux qui ont besoin d'outils lisibles : courrier, profils publics, historiques, patch notes, devlogs, guides et futures archives de guerre.
            </p>
          </div>
          <div className="mt-12 grid gap-4">
            {principles.map((principle, index) => (
              <article key={principle} className="panel grid gap-4 p-6 md:grid-cols-[72px_1fr]">
                <span className="text-4xl font-bold text-[#b99654]">{String(index + 1).padStart(2, "0")}</span>
                <p className="font-sans text-base leading-7 text-[#d8ccb1]">{principle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaPanel />
    </main>
  );
}
