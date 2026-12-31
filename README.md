# Eco Build Club — Site officiel

Refonte du site de l'Eco Build Club (FST Errachidia).
**React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion 11**

Design moderne et immersif : hero parallax, animations au scroll, cartes
interactives, modales animées et formulaires fonctionnels (Web3Forms).

---

## 🚀 Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseigne tes clés Web3Forms
npm run dev                  # http://localhost:5173
```

Build de production :

```bash
npm run build      # génère /dist
npm run preview    # prévisualise le build
```

---

## 📮 Configuration des formulaires (Web3Forms)

Le site est **statique** : les formulaires passent par [Web3Forms](https://web3forms.com)
(offre gratuite — **250 soumissions/mois**, plus généreuse que Formspree).

1. Va sur https://web3forms.com et crée un compte (ou connecte-toi avec Google)
2. **Create Access Key** → renseigne l'e-mail de réception (ex. `ecobuild.club.fste@gmail.com`)
   → répète une 2ème fois si tu veux deux clés distinctes (une pour chaque formulaire)
3. Renseigne `.env.local` :

```
VITE_WEB3FORMS_QUESTION_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
VITE_WEB3FORMS_JOIN_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

> Les données arrivent directement dans la boîte mail liée à la clé.
> Le sujet des e-mails est préfixé `[Question]` / `[Adhésion]` via le champ `subject`.

Le hook d'envoi est dans `src/hooks/useWeb3Forms.js` — utilisé par `QuestionForm.jsx`
et `pages/Join.jsx`.

---

## ☁️ Déploiement Netlify

Le fichier `netlify.toml` est déjà configuré :

| Réglage            | Valeur          |
| ------------------ | --------------- |
| Build command      | `npm run build` |
| Publish directory  | `dist`          |
| SPA redirect       | `/* → /index.html` |

Ajoute les variables `VITE_FORMSPREE_QUESTION_ID` et `VITE_FORMSPREE_JOIN_ID`
dans **Site settings → Environment variables**.

## ▲ Déploiement Vercel (alternative)

Le fichier `vercel.json` est déjà configuré (build, dossier de sortie, redirection SPA).

```bash
npm install -g vercel   # une seule fois
vercel                  # depuis le dossier du projet — déploiement de preview
vercel --prod           # déploiement en production (lien définitif)
```

La première exécution ouvre le navigateur pour te connecter (GitHub, GitLab,
Bitbucket ou e-mail) — aucun dépôt Git n'est nécessaire, Vercel déploie
directement le dossier local. Ajoute ensuite `VITE_FORMSPREE_QUESTION_ID` et
`VITE_FORMSPREE_JOIN_ID` dans **Project → Settings → Environment Variables**,
puis relance `vercel --prod` pour qu'elles soient prises en compte.

---

## 🗂️ Structure

Routage : **react-router-dom**. Transitions de page via `AnimatePresence` (App.jsx).

| Route                   | Page                                             |
| ----------------------- | ------------------------------------------------ |
| `/`                     | Accueil (toutes les sections)                    |
| `/rejoindre`            | Formulaire d'adhésion complet (2 étapes)          |
| `/activites/:slug`      | Page d'une activité (`conferences`, `formations`, `visites`) |

```
src/
├── App.jsx                 Router + transitions de page + Navbar/Footer
├── main.jsx                <BrowserRouter>
├── index.css               Tailwind + design system (tokens, boutons, champs)
├── context/
│   └── ui.jsx              openContact() / goToSection() partagés (nav inter-pages)
├── pages/
│   ├── Home.jsx            Hero · Activités · Formations · Club · Galerie · Équipe · Contact · Carte
│   ├── Join.jsx            Formulaire d'adhésion complet, 2 étapes, cartes à icônes
│   └── ActivityPage.jsx    En-tête + contenu (ou « bientôt disponible ») + autres activités
├── data/
│   ├── formations.js       Formations : Topographie, DIALux, Archicad
│   ├── activities.js       3 activités (chacune sa page ; `sections: []` = à compléter)
│   ├── team.js             Bureau (10 membres)
│   ├── gallery.js          Liste des photos de la galerie
│   └── social.js           Réseaux sociaux, e-mail, localisation FST
├── hooks/                  useWeb3Forms · useLockBody
├── lib/motion.js           Variants Framer Motion partagés
└── components/
    ├── Intro · ScrollProgress · ScrollManager (scroll au changement de route)
    ├── Navbar · Hero · Reveal · Footer
    ├── Activities · ActivityIcon
    ├── Formations · FormationCard · FormationModal
    ├── About · Team · TeamCard
    ├── Gallery                 grille + lightbox (masque les photos manquantes)
    ├── LocationMap             carte Google Maps (iframe, sans clé API)
    ├── SocialLinks             icônes Instagram / Facebook / LinkedIn / TikTok
    └── Contact · Field · FormStatus · QuestionForm · JoinForm
```

### Ajouter du contenu à une activité

Dans `src/data/activities.js`, remplis le tableau `sections` de l'activité :

```js
sections: [
  { title: "Programme", body: "..." },
  { title: "Intervenants", body: "..." },
]
```

Tant qu'il est vide, la page affiche « Contenu bientôt disponible ».

---

## 🖼️ Ajouter les visuels

Le site fonctionne sans ces fichiers (initiales / images de secours), mais pour le
rendu final :

| Fichier                          | Contenu                                             |
| -------------------------------- | -------------------------------------------------- |
| `public/logo.png`                | Logo officiel Eco Build Club (fond transparent)     |
| `public/team/<slug>.jpg`         | Photos des 10 membres — voir `public/team/README.md` |
| `public/formations/*.jpg`        | Affiches Topographie / DIALux / Archicad — voir `public/formations/README.md` |
| `public/gallery/photo-01..08.jpg` | Photos de la galerie — voir `public/gallery/README.md` |

Textes : membres → `src/data/team.js` · formations → `src/data/formations.js` ·
activités → `src/data/activities.js` · réseaux/e-mail/adresse → `src/data/social.js`.

## 🎨 Personnalisation

- **Couleurs** : palette `eco.*` dans `tailwind.config.js` (vert écologique).
- **Logo** : remplace `public/logo.svg` et/ou le SVG inline dans `src/components/Logo.jsx`.
- **Images** : URLs Unsplash dans `Hero.jsx`, `About.jsx` et `data/formations.js` —
  remplace-les par tes propres photos (place-les dans `public/` et référence `/mon-image.jpg`).
- **Animations** : règle les durées / easings dans `src/lib/motion.js`.

---

## ♿ Accessibilité

`prefers-reduced-motion` est respecté (voir `index.css`) : les animations sont
neutralisées pour les personnes qui le demandent.
