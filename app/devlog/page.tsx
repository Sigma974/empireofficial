import { PageHero } from "@/components/page-hero";
import { devlogPosts } from "@/data/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Devlog",
  description:
    "Devlog EMPIRE : articles de développement sur le Respect, les guerres émergentes, le MMO mafieux persistant et le site public indexable.",
  path: "/devlog",
});

export default function DevlogPage() {
  return (
    <main>
      <PageHero
        eyebrow="Devlog"
        title="Carnets de développement d'un empire criminel."
        description="Le devlog documente les choix de design, l'évolution du serveur, le SEO public et les systèmes sociaux d'EMPIRE."
      />
      <section className="py-16">
        <div className="container grid gap-5 lg:grid-cols-3">
          {devlogPosts.map((post) => (
            <article key={post.slug} className="panel flex flex-col p-7">
              <time className="font-sans text-sm text-[#b99654]" dateTime={post.date}>
                {post.date}
              </time>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#f4ecd8]">{post.title}</h2>
              <p className="font-sans mt-4 text-sm leading-7 text-[#c9bea4]">{post.summary}</p>
              <p className="font-sans mt-6 text-base leading-7 text-[#d8ccb1]">{post.content}</p>
              <div className="font-sans mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-[0.12em] text-[#080907]">
                {post.tags.map((tag) => (
                  <span key={tag} className="bg-[#b99654] px-3 py-2 font-bold">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
