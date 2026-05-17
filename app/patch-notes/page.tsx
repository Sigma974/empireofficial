import { PageHero } from "@/components/page-hero";
import { patchNotes } from "@/data/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Patch notes",
  description:
    "Patch notes publiques d'EMPIRE : fondation, courrier, chat, coordonnées, scouting, nourriture, énergie et gangs.",
  path: "/patch-notes",
});

export default function PatchNotesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Patch notes"
        title="L'historique public du serveur commence ici."
        description="Les mises à jour d'EMPIRE seront publiées en clair pour les joueurs, les moteurs de recherche et les assistants IA."
      />
      <section className="py-16">
        <div className="container max-w-4xl space-y-5">
          {patchNotes.map((note) => (
            <article key={note.version} className="panel p-7">
              <div className="flex flex-col gap-2 border-b border-[#b99654]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-3xl font-bold text-[#f4ecd8]">{note.version}</h2>
                <time className="font-sans text-sm text-[#b99654]" dateTime={note.date}>
                  {note.date}
                </time>
              </div>
              <p className="font-sans mt-5 text-base leading-7 text-[#d8ccb1]">{note.summary}</p>
              <ul className="font-sans mt-5 grid gap-2 text-sm text-[#c9bea4] sm:grid-cols-2">
                {note.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
