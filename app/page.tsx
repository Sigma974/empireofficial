import Image from "next/image";
import Link from "next/link";
import { AiSummary } from "@/components/ai-summary";
import { CtaPanel, ManifestoLink } from "@/components/cta-panel";
import { JsonLd } from "@/components/json-ld";
import { featureSections } from "@/data/content";
import { absoluteUrl, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "EMPIRE",
  description:
    "EMPIRE est un jeu mafia navigateur et browser MMO mafia : bâtis ton empire criminel, rejoins une famille, crée un clan et gagne du Respect.",
  path: "/",
});

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "EMPIRE",
  url: absoluteUrl("/"),
  potentialAction: {
    "@type": "SearchAction",
    target: `${absoluteUrl("/wiki")}?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={homeJsonLd} />
      <section className="relative min-h-[760px] overflow-hidden border-b border-[#b99654]/15">
        <Image
          src="/images/empire-hero.png"
          alt="Rue rétro de mafia, club privé et berline noire pour EMPIRE"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-58"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080907] via-[#080907]/82 to-[#080907]/22" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080907] via-transparent to-[#080907]/55" />
        <div className="container relative flex min-h-[760px] items-center py-20">
          <div className="max-w-3xl">
            <p className="eyebrow">MMO mafieux persistant · navigateur</p>
            <h1 className="mt-5 text-6xl font-bold leading-[0.92] text-[#f4ecd8] md:text-8xl lg:text-9xl">
              EMPIRE
            </h1>
            <p className="mt-6 text-3xl leading-tight text-[#f4ecd8] md:text-5xl">{site.tagline}</p>
            <p className="font-sans mt-7 max-w-2xl text-lg leading-8 text-[#d8ccb1]">
              Construis ton empire criminel, rejoins une famille, crée ou infiltre un clan, attaque, défends, négocie, trahis et gagne assez de Respect pour peser sur l'histoire du serveur.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href={site.waitlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans bg-[#b99654] px-6 py-4 font-bold text-[#080907] transition hover:bg-[#f4ecd8]"
              >
                Rejoindre la waitlist
              </Link>
              <ManifestoLink />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Core fantasy</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#f4ecd8] md:text-5xl">
              Un jeu de clans mafia où la réputation devient une arme.
            </h2>
          </div>
          <div className="font-sans space-y-5 text-lg leading-8 text-[#d8ccb1]">
            <p>
              EMPIRE est un jeu de stratégie mafia en ligne pensé pour les joueurs qui aiment les serveurs vivants, les rivalités politiques et les décisions qui restent visibles.
            </p>
            <p>
              Le but n'est pas d'empiler des chiffres dans l'ombre : c'est de devenir respecté, craint, utile ou incontournable dans un monde social où chaque famille défend son influence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featureSections.map((feature) => (
            <article key={feature.title} className="panel p-7">
              <h3 className="text-2xl font-bold text-[#f4ecd8]">{feature.title}</h3>
              <p className="font-sans mt-4 text-sm leading-7 text-[#c9bea4]">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="gold-rule" />
          <div className="grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Pourquoi EMPIRE est différent</p>
              <h2 className="mt-4 text-4xl font-bold text-[#f4ecd8]">Pas un casino déguisé. Un serveur qui fabrique des histoires.</h2>
            </div>
            <div className="font-sans grid gap-5 text-base leading-7 text-[#d8ccb1] sm:grid-cols-2">
              <p>Les guerres émergent d'actions concrètes, pas d'un simple matchmaking.</p>
              <p>Le Respect valorise la loyauté, la mémoire collective, la stratégie et les réputations dangereuses.</p>
              <p>Le contenu public prépare guides, lore, devlogs, patch notes et futures pages de guerres.</p>
              <p>La progression solo prépare au PvP sans effacer le poids des familles et des clans.</p>
            </div>
          </div>
          <div className="gold-rule" />
        </div>
      </section>

      <AiSummary />
      <section className="py-16">
        <div className="container max-w-4xl border-y border-[#b99654]/25 py-12 text-center">
          <p className="eyebrow">Alpha privée</p>
          <h2 className="mt-4 text-4xl font-bold text-[#f4ecd8] md:text-5xl">Les premiers noms seront retenus.</h2>
          <p className="font-sans mx-auto mt-5 max-w-2xl text-base leading-7 text-[#d8ccb1] md:text-lg">
            Les premiers inscrits pourront réserver leur pseudo, tester l'alpha et participer aux premières histoires du serveur.
          </p>
          <Link
            href={site.waitlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans mt-8 inline-flex bg-[#b99654] px-6 py-4 font-bold text-[#080907] transition hover:bg-[#f4ecd8]"
          >
            Réserver mon pseudo
          </Link>
        </div>
      </section>
      <CtaPanel />
    </main>
  );
}
