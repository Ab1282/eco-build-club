// "Nos Activités" — chaque activité a sa propre page (/activites/<slug>).
// Le champ `sections` peut rester vide : la page affiche alors un état
// « contenu bientôt disponible », prêt à être complété plus tard.

export const activities = [
  {
    slug: "conferences",
    title: "Conférences Inspirantes",
    icon: "conference",
    excerpt:
      "Venez écouter des experts de l'architecture durable et de l'urbanisme écologique partager leurs visions du futur.",
    intro:
      "Des rencontres avec des professionnels et des chercheurs qui font avancer la construction responsable. Chaque conférence est l'occasion d'échanger, de poser des questions et d'élargir sa vision du métier.",
    hero:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1600&q=80",
    sections: [],
  },
  {
    slug: "formations",
    title: "Formations Pratiques",
    icon: "training",
    excerpt:
      "Le Master BDEEAT partage son savoir-faire : workshops, retours d'expérience et échanges avec des acteurs du bâtiment responsable.",
    intro:
      "Des ateliers concrets autour des logiciels et méthodes du génie civil et de l'efficacité énergétique : topographie, DIALux, Archicad, et plus encore.",
    hero:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1600&q=80",
    // Renvoie vers la section formations de l'accueil
    link: { label: "Voir les formations passées", to: "/#formations" },
    sections: [],
  },
  {
    slug: "visites",
    title: "Visites de Chantiers",
    icon: "visit",
    excerpt:
      "Découvrez les coulisses des projets de construction les plus innovants et écologiques de la région.",
    intro:
      "Sortir de la salle de cours pour voir la théorie prendre forme : visites de chantiers, échanges avec les équipes sur site et découverte des matériaux et techniques durables.",
    hero:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    sections: [],
  },
];

export function getActivity(slug) {
  return activities.find((a) => a.slug === slug);
}
