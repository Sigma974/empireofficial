import { PageHero } from "@/components/page-hero";
import { families } from "@/data/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Familles",
  description:
    "Les cinq familles d'EMPIRE : philosophies, bonus futurs, troupes spéciales et styles de jeu pour un jeu de clans mafia.",
  path: "/families",
});

export default function FamiliesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Familles"
        title="Cinq maisons. Cinq façons d'être respecté."
        description="Chaque famille donne une lecture différente du pouvoir : argent, force, secrets, territoire ou influence. La structure est prête à évoluer avec les bonus et troupes spéciales."
      />
      <section className="py-16">
        <div className="container grid gap-5 lg:grid-cols-5">
          {families.map((family) => (
            <article key={family.name} className="panel p-6">
              <p className="eyebrow">Famille</p>
              <h2 className="mt-3 text-3xl font-bold text-[#f4ecd8]">{family.name}</h2>
              <dl className="font-sans mt-6 space-y-5 text-sm leading-6 text-[#c9bea4]">
                <div>
                  <dt className="font-bold text-[#b99654]">Philosophie</dt>
                  <dd>{family.philosophy}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#b99654]">Bonus</dt>
                  <dd>{family.bonus}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#b99654]">Troupe spéciale future</dt>
                  <dd>{family.specialTroop}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#b99654]">Style de jeu</dt>
                  <dd>{family.playstyle}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
