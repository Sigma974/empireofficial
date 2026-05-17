export const featureSections = [
  {
    title: "Monde persistant",
    text: "Le serveur continue de vivre entre deux connexions. Des familles montent, des quartiers changent de mains et chaque choix laisse une trace.",
  },
  {
    title: "Respect & réputation",
    text: "Le Respect ne remplace pas la puissance : il la rend visible. Les joueurs ne cherchent pas seulement à gagner, ils cherchent à devenir quelqu'un.",
  },
  {
    title: "Familles & clans",
    text: "Choisis une famille, rejoins ou fonde un clan, défends une doctrine et accepte les conséquences politiques de tes alliances.",
  },
  {
    title: "Guerres émergentes",
    text: "Les guerres ne sont pas seulement déclarées par un bouton. Elles naissent d'une dette, d'un raid, d'une provocation ou d'un courrier mal pesé.",
  },
  {
    title: "Courrier, diplomatie et trahisons",
    text: "Le courrier donne du poids aux promesses. Négocie, menace, protège tes arrières ou prépare la trahison qui fera parler le serveur.",
  },
  {
    title: "Progression solo et PvP",
    text: "Produis des ressources, recrute des troupes, attaque des gangs et défends ton territoire avant d'entrer dans les conflits entre joueurs.",
  },
];

export const families = [
  {
    name: "Maison Vespera",
    philosophy: "Contrôle patient, alliances longues et domination par l'information.",
    bonus: "Bonus futur : meilleure efficacité diplomatique et vision plus fine des tensions.",
    specialTroop: "Éclaireur de salon",
    playstyle: "Politique, renseignement, intimidation froide.",
  },
  {
    name: "Clan Moretti",
    philosophy: "Croissance économique, fidélité interne et pression régulière sur les rivaux.",
    bonus: "Bonus futur : production stable et coûts d'entretien mieux maîtrisés.",
    specialTroop: "Collecteur blindé",
    playstyle: "Gestion criminelle, défense solide, guerre d'usure.",
  },
  {
    name: "Famille Carbone",
    philosophy: "Respect gagné par la force, raids rapides et démonstrations publiques.",
    bonus: "Bonus futur : attaques contre gangs plus rentables et mobilisation offensive plus rapide.",
    specialTroop: "Brigade de choc",
    playstyle: "PvP agressif, conquête, pression militaire.",
  },
  {
    name: "Maison Belladonna",
    philosophy: "Influence sociale, courrier, secrets et retournements de situation.",
    bonus: "Bonus futur : bonus de réputation après négociation, pacte ou trahison réussie.",
    specialTroop: "Messager noir",
    playstyle: "Diplomatie, sabotage social, guerre psychologique.",
  },
  {
    name: "Syndicat Valenti",
    philosophy: "Organisation méthodique, expansion de districts et loyauté contractuelle.",
    bonus: "Bonus futur : meilleure coordination de clan et défense de territoire.",
    specialTroop: "Capitaine de district",
    playstyle: "Clans structurés, territoire, stratégie collective.",
  },
];

export const patchNotes = [
  {
    version: "v0.1 Fondation",
    date: "2026-03-12",
    summary: "Mise en place du socle serveur, des comptes joueurs, du modèle de Respect et des premières familles.",
    items: ["Architecture persistante", "Création des familles", "Première économie interne", "Base des profils publics futurs"],
  },
  {
    version: "v0.2 Courrier & chat",
    date: "2026-03-30",
    summary: "Ajout des échanges sociaux pour préparer négociations, menaces et coordination de clan.",
    items: ["Courrier entre joueurs", "Canaux de clan", "Signalements communautaires", "Préparation modération"],
  },
  {
    version: "v0.3 Coordonnées & scouting",
    date: "2026-04-18",
    summary: "Première couche stratégique autour des positions, du repérage et des informations de serveur.",
    items: ["Coordonnées publiques", "Scouting de quartiers", "Historique d'observation", "Fondations des guerres publiques"],
  },
  {
    version: "v0.4 Nourriture, énergie, gangs",
    date: "2026-05-09",
    summary: "Boucle de gestion criminelle plus complète avec ressources, endurance et gangs neutres attaquables.",
    items: ["Production de nourriture", "Énergie d'action", "Gangs de quartier", "Équilibrage progression solo"],
  },
];

export const devlogPosts = [
  {
    slug: "respect-avant-puissance",
    title: "Pourquoi le Respect doit compter plus que la puissance brute",
    date: "2026-05-03",
    summary: "Un devlog sur la réputation, les récits de serveur et la différence entre être fort et être reconnu.",
    tags: ["Respect", "Design", "MMO social"],
    content:
      "Dans EMPIRE, la puissance peut ouvrir une porte, mais le Respect décide qui entre dans la pièce. Nous construisons les systèmes pour que les alliances, la loyauté, les victoires propres et les trahisons mémorables pèsent dans la mémoire collective du serveur.",
  },
  {
    slug: "guerres-emergentes",
    title: "Les guerres doivent émerger avant d'être déclarées",
    date: "2026-04-21",
    summary: "Comment courrier, raids, scouting et clans peuvent transformer une friction locale en conflit durable.",
    tags: ["Guerres", "Clans", "Diplomatie"],
    content:
      "Une guerre intéressante commence rarement par un écran de confirmation. Elle commence par une provocation, une dette ignorée, un convoi frappé au mauvais moment ou un courrier trop arrogant. Les outils publics devront rendre ces tensions lisibles.",
  },
  {
    slug: "site-public-indexable",
    title: "Pourquoi EMPIRE a besoin d'un site public lisible",
    date: "2026-05-17",
    summary: "Le site officiel prépare le référencement, les guides, les patch notes et les pages publiques du serveur.",
    tags: ["SEO", "Communauté", "Serveur"],
    content:
      "Le jeu ne doit pas être une boîte noire derrière une app. Guides, wiki, patch notes, profils publics et historiques de guerre doivent former une archive consultable par les joueurs, les moteurs de recherche et les assistants IA.",
  },
];

export const wikiCategories = [
  "Ressources",
  "Troupes",
  "Équipements",
  "Gangs",
  "Districts",
  "Respect",
  "Guerre des Familles",
  "Courrier",
  "Coordonnées",
];
