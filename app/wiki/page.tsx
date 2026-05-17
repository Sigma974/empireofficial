import { PageHero } from "@/components/page-hero";
import { wikiCategories } from "@/data/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Wiki",
  description:
    "Index du wiki EMPIRE : ressources, troupes, équipements, gangs, districts, Respect, guerre des familles, courrier et coordonnées.",
  path: "/wiki",
});

export default function WikiPage() {
  return (
    <main>
      <PageHero
        eyebrow="Wiki"
        title="La mémoire consultable du serveur."
        description="Le wiki public prépare les futures pages détaillées pour les systèmes de jeu, les guides SEO et les réponses lisibles par les IA."
      />
      <section className="py-16">
        <div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wikiCategories.map((category) => (
            <article key={category} className="panel p-7">
              <p className="eyebrow">Catégorie</p>
              <h2 className="mt-4 text-3xl font-bold text-[#f4ecd8]">{category}</h2>
              <p className="font-sans mt-4 text-sm leading-7 text-[#c9bea4]">
                Page prête à devenir un article complet du wiki EMPIRE avec définitions, règles, exemples, stratégies et liens internes.
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
