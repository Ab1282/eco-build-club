// Contenu éditorial des formations passées de l'Eco Build Club.
// Ajouter une nouvelle formation = ajouter un objet dans ce tableau.
//
// `poster`  : affiche officielle de la formation -> public/formations/<fichier>
// `image`   : visuel de secours (utilisé si l'affiche n'est pas encore ajoutée)

export const formations = [
  {
    slug: "topographie",
    title: "Topographie",
    tagline: "Lire le terrain, maîtriser l'espace.",
    summary:
      "Une immersion pratique dans les instruments et méthodes de la topographie moderne, des fondamentaux théoriques aux relevés de terrain.",
    speaker: "MATOU YOUSSEF",
    speakerRole: "Ingénieur Topographe",
    date: "19 mai 2025",
    location: "En ligne — Google Meet",
    format: "Webinaire",
    poster: "/formations/topographie.jpeg",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
    accent: "from-emerald-500/25 via-emerald-700/10 to-emerald-950/60",
    objectives: [
      "Introduction aux appareils topographiques",
      "Notions générales sur la topographie",
      "Techniques de mesure et relevés topographiques",
    ],
    organizer: "Eco Build Club — FST Errachidia",
  },
  {
    slug: "dialux",
    title: "DIALux",
    tagline: "Maîtrisez l'éclairage, concevez l'excellence.",
    summary:
      "Apprenez à concevoir, simuler et optimiser vos projets d'éclairage avec DIALux : du calcul d'éclairement au rendu 3D réaliste, dans le respect des normes.",
    speaker: "Pr Malika OUHADOU",
    speakerRole: "Enseignante-chercheuse",
    date: "15h",
    location: "FST Errachidia",
    format: "Atelier présentiel",
    poster: "/formations/dialux.jpeg",
    image:
      "https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1400&q=80",
    accent: "from-lime-400/25 via-emerald-600/10 to-emerald-950/60",
    objectives: [
      "Créer un projet d'éclairage complet",
      "Utiliser les outils de conception DIALux",
      "Réaliser des simulations et analyses précises",
    ],
    organizer: "Eco Build Club — FST Errachidia",
  },
  {
    slug: "archicad",
    title: "Archicad",
    tagline: "Du plan 2D à la maquette 3D.",
    summary:
      "Prise en main d'Archicad pour la conception architecturale : interface, outils de dessin et de modélisation, production de plans 2D et de maquettes 3D.",
    speaker: "ACHRAF SAJID",
    speakerRole: "Intervenant Archicad",
    date: "22 mai 2025 — 17h00",
    location: "FST Errachidia",
    format: "Atelier présentiel",
    poster: "/formations/archicad.png",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    accent: "from-emerald-400/25 via-emerald-600/10 to-emerald-950/60",
    objectives: [
      "Découvrir l'interface d'Archicad",
      "Maîtriser les outils de dessin et de modélisation",
      "Réaliser des plans 2D et des maquettes 3D",
    ],
    organizer: "Eco Build Club — FST Errachidia",
  },
];
