# AfriDoor — Vidéo Promotionnelle Reel

Projet Remotion pour la vidéo promotionnelle AfriDoor SRL.
Format : Instagram Reel / TikTok — 1080×1920 · 30fps · 30 secondes

## Structure du projet

```
afridoor-video/
├── src/
│   ├── index.ts          # Entry point Remotion
│   ├── Root.tsx          # Composition principale
│   ├── Video.tsx         # Assemblage des scènes + crossfades
│   ├── constants.ts      # Couleurs, helpers d'animation
│   └── scenes/
│       ├── SceneIntro.tsx    # 0-6s  : Logo AfriDoor animé + slogan
│       ├── SceneProblem.tsx  # 5-12s : Problème (50km de l'épicerie)
│       ├── SceneSolution.tsx # 11-19s: Solution (camion livraison animé)
│       ├── SceneProducts.tsx # 18-25s: Cartes produits (4 catégories)
│       └── SceneCTA.tsx      # 24-30s: Appel à l'action final
├── package.json
├── tsconfig.json
└── remotion.config.ts
```

## Installation

```bash
npm install
```

## Lancer le studio (prévisualisation)

```bash
npm start
# Ouvre http://localhost:3000
# Tu peux scrubber frame par frame, tester chaque scène
```

## Rendre la vidéo

```bash
# MP4 complet (30 secondes)
npm run build
# → out/afridoor-reel.mp4

# Preview image (frame 0)
npm run still
# → out/preview.png
```

## Personnalisation

### Couleurs — src/constants.ts
```ts
export const COLORS = {
  green: "#1A6B3C",   // Vert AfriDoor principal
  gold: "#F5A623",    // Or décoratif
  amber: "#E8820C",   // Or foncé
  // ...
};
```

### Timing des scènes — src/Video.tsx
```ts
const SCENES = [
  { id: "intro",    start: 0,   end: 180 }, // frames (÷30 = secondes)
  { id: "problem",  start: 160, end: 360 },
  { id: "solution", start: 340, end: 570 },
  { id: "products", start: 550, end: 750 },
  { id: "cta",      start: 730, end: 900 },
];
```
Les scènes se chevauchent de 20 frames pour un crossfade fluide.

### Numéro de téléphone — src/scenes/SceneCTA.tsx
Chercher `+32 XXX XX XX XX` et remplacer par le vrai numéro.

### Site web — src/scenes/SceneCTA.tsx
Chercher `afridoor.be` et mettre à jour si nécessaire.

## Scènes — Description détaillée

| Scène | Frames | Durée | Contenu |
|---|---|---|---|
| Intro | 0-180 | 0-6s | Logo hexagonal animé, wordmark "AFRIDOOR", slogan "Vos saveurs d'Afrique sans vous déplacer" |
| Problème | 160-360 | 5-12s | Carte simplifiée Brabant, pin maison vs épicerie Bruxelles, distance 50km en rouge |
| Solution | 340-570 | 11-19s | Camion AfriDoor qui traverse l'écran sur une route, packages qui apparaissent, checkmark |
| Produits | 550-750 | 18-25s | 4 cartes produits animées (légumes, poissons, épicerie, packs famille) |
| CTA | 730-900 | 24-30s | Logo re-appear, bouton commander, WhatsApp, coordonnées, tagline finale |

## Ajouter de vraies photos (étape suivante)

Quand tu auras des photos de produits, tu peux les intégrer dans Remotion :

```tsx
import { Img, staticFile } from "remotion";

// Dans une scène :
<Img src={staticFile("photos/legumes.jpg")}
  style={{ width: 300, height: 300, borderRadius: 16, objectFit: "cover" }} />
```

Place les photos dans le dossier `public/photos/`.

## Publier sur GitHub

```bash
git init
git add .
git commit -m "feat: AfriDoor promotional video Remotion project"
git remote add origin https://github.com/TON-USERNAME/afridoor-video.git
git push -u origin main
```

## Rendre sur AWS Lambda (optionnel — rendu rapide dans le cloud)

```bash
npm install @remotion/lambda
npx remotion lambda deploy
npx remotion lambda render AfriDoorReel
```
