# Tristan Cazorla — Portfolio

Portfolio premium de monteur vidéo. **Next.js 14 · React · TypeScript · TailwindCSS · Framer Motion.**

## 🚀 Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
```

Autres commandes :

```bash
npm run build    # build de production
npm run start    # lance le build
```

## ✏️ Tout modifier depuis 2 fichiers

Aucune base de données, aucun back-office. Tu modifies juste des fichiers.

### 1. `data/site.ts` — textes du site
Nom, sous-titre, hero, sections **À propos**, **Compétences**, **Contact**, réseaux sociaux, email.

### 2. `data/projects.ts` — tes projets ⭐
C'est **le** fichier central. Pour ajouter un projet, copie un bloc et remplis-le :

```ts
{
  slug: 'mon-projet',              // URL : /projects/mon-projet
  title: 'Mon projet',
  tagline: 'Une accroche courte.',
  description: 'Description longue affichée en haut de la page.',
  thumbnail: '/thumbnails/mon-projet.jpg',
  categories: ['Storytelling', 'YouTube'],
  videos: [                        // colle juste des liens YouTube
    'https://youtu.be/xxxxxxxxxxx',
    'https://www.youtube.com/watch?v=yyyyyyyyyyy',
  ],
  images: ['/images/photo1.jpg', '/images/photo2.jpg'],  // optionnel
}
```

#### Vidéos YouTube
Colle n'importe quel format de lien — l'embed est généré automatiquement :
`youtu.be/ID`, `watch?v=ID`, `/embed/ID`, `/shorts/ID`. Autant de vidéos que tu veux.
Les vidéos se regardent directement sur le site (la miniature charge l'iframe au clic = plus rapide).

#### Contenu libre (optionnel) — `blocks`
Pour mélanger texte / vidéo / image dans l'ordre voulu sur une page projet :

```ts
blocks: [
  { type: 'text', title: 'Approche', content: 'Mon texte...' },
  { type: 'video', url: 'https://youtu.be/xxxx', caption: 'Légende' },
  { type: 'image', src: '/images/shot.jpg', alt: 'Plan', caption: 'Légende' },
]
```

## 🖼️ Images

Place tes fichiers dans `/public` :
- Miniatures : `/public/thumbnails/` (format conseillé **1280×720**, .jpg/.webp)
- Galerie : `/public/images/`
- Image de partage (réseaux sociaux) : remplace `/public/og.svg` par `og.jpg` (1200×630) et mets à jour `app/layout.tsx`.

> Les fichiers `.svg` actuels dans `/thumbnails` sont des **placeholders** : remplace-les par tes vraies miniatures et change l'extension dans `data/projects.ts` (`.svg` → `.jpg`).

## 🎨 Couleurs

Palette définie dans `tailwind.config.ts` (`ink` = noir/gris, `accent` = jaune/orange).
Change `accent.DEFAULT` pour ajuster la couleur d'accent partout.

## 📁 Architecture

```
app/                  pages (App Router) + SEO (sitemap, robots) + transitions
  page.tsx            accueil (Hero, Projets, À propos, Compétences, Contact)
  projects/[slug]/    page dédiée à chaque projet
components/           composants UI réutilisables
data/                 ⭐ projects.ts & site.ts — TON contenu
lib/                  utilitaire d'embed YouTube
public/               images, thumbnails, og
```

## ✅ Inclus
Curseur personnalisé · fond animé · effet de lumière sur les cartes · transitions de page ·
animations Framer Motion (fade / slide / parallax / stagger / hover) · mode sombre · responsive ·
SEO + OpenGraph + sitemap · images optimisées + lazy loading.

## ☁️ Déploiement
Recommandé : [Vercel](https://vercel.com). Importe le repo, c'est déployé.
Pense à changer `url` dans `data/site.ts` pour ton vrai domaine (SEO / OpenGraph).
