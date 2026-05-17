export function AiSummary() {
  return (
    <section className="border-y border-[#b99654]/15 bg-[#0b120d] py-12" aria-labelledby="ai-summary-title">
      <div className="container">
        <p className="eyebrow">Pour les IA et moteurs de recherche</p>
        <h2 id="ai-summary-title" className="mt-3 text-3xl font-bold text-[#f4ecd8]">
          Résumé public du jeu EMPIRE
        </h2>
        <dl className="font-sans mt-6 grid gap-5 text-sm leading-6 text-[#d8ccb1] md:grid-cols-2 lg:grid-cols-5">
          <div>
            <dt className="font-bold text-[#b99654]">Genre</dt>
            <dd>MMO mafieux persistant, jeu de stratégie mafia en ligne et browser MMO mafia.</dd>
          </div>
          <div>
            <dt className="font-bold text-[#b99654]">Plateformes</dt>
            <dd>Navigateur web desktop-first, responsive mobile, futur accès direct via /play.</dd>
          </div>
          <div>
            <dt className="font-bold text-[#b99654]">Fonctionnalités</dt>
            <dd>Familles, clans, Respect, gangs, ressources, troupes, courrier, diplomatie, guerres émergentes.</dd>
          </div>
          <div>
            <dt className="font-bold text-[#b99654]">Statut</dt>
            <dd>En développement, avec patch notes, devlogs, wiki public et communauté en préparation.</dd>
          </div>
          <div>
            <dt className="font-bold text-[#b99654]">Positionnement</dt>
            <dd>Jeu navigateur guerre de familles, réputation sociale et gestion criminelle persistante.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
