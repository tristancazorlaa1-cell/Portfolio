/**
 * ─────────────────────────────────────────────────────────────
 *  FICHIER CENTRAL DES PROJETS
 * ─────────────────────────────────────────────────────────────
 *  Pour ajouter un projet : copie un bloc { ... } et remplis-le.
 *
 *  - thumbnail : chemin d'une image dans /public (ex: '/thumbnails/vlog.jpg')
 *  - videos    : colle simplement des liens YouTube, les embeds sont automatiques.
 *                Formats acceptés : youtu.be/xxxx, watch?v=xxxx, /embed/xxxx, /shorts/xxxx
 *  - images    : chemins d'images dans /public
 *  - blocks    : (optionnel) contenu libre ordonné — texte, vidéo ou image,
 *                mélangés dans l'ordre que tu veux. Voir l'exemple "storytelling".
 * ─────────────────────────────────────────────────────────────
 */

export type ContentBlock =
  | { type: 'text'; title?: string; content: string }
  | { type: 'video'; url: string; caption?: string }
  | { type: 'image'; src: string; alt?: string; caption?: string };

export interface Project {
  /** identifiant utilisé dans l'URL : /projects/<slug> */
  slug: string;
  title: string;
  /** courte accroche affichée sous le titre */
  tagline: string;
  /** description longue affichée en haut de la page projet */
  description: string;
  /** image de la carte (dans /public) */
  thumbnail: string;
  /** catégories / tags */
  categories: string[];
  /** liens YouTube — embeds générés automatiquement */
  videos: string[];
  /** galerie d'images (dans /public) */
  images?: string[];
  /** contenu libre ordonné (optionnel) */
  blocks?: ContentBlock[];
  /**
   * Orientation des vidéos : 'vertical' = format short 9:16 (Shorts/Reels/TikTok),
   * 'horizontal' (par défaut) = format classique 16:9.
   */
  orientation?: 'horizontal' | 'vertical';
}

export const projects: Project[] = [
  {
    slug: 'storytelling',
    title: 'Storytelling',
    tagline: 'Des narrations qui captivent du début à la fin.',
    description:
      "Le storytelling est au cœur de mon travail. Chaque vidéo est construite comme un film : une accroche forte, une montée en tension, et un rythme pensé pour que le spectateur reste jusqu'au bout. Découpage narratif, sound design et étalonnage cinématique se mettent au service de l'émotion.",
    thumbnail: '/thumbnails/ChatGPT Image 29 juin 2026, 13_51_01.png', // remplace par '/thumbnails/storytelling.jpg'
    categories: ['Storytelling', 'Cinématique', 'YouTube'],
    videos: [
      'https://www.youtube.com/watch?v=h-sxUPdpwuI',
      'https://www.youtube.com/watch?v=owKhiW7k260',
      'https://www.youtube.com/watch?v=Vpt4LjWrPVU&t=110s',
      'https://www.youtube.com/watch?v=3pCGerJ-MJA&t=67s',
    ],
    images: [],
    blocks: [
      {
        type: 'text',
        title: 'Approche',
        content:
          "Je commence toujours par la structure narrative : où est l'accroche, où sont les pics d'attention, comment relancer la curiosité. Le montage technique vient ensuite servir cette intention.",
      },
    ],
  },
  {
    slug: 'vlog-divertissement',
    title: 'Vlog / Divertissement',
    tagline: 'Énergie, rythme et fun pour un contenu addictif.',
    description:
      "Pour les vlogs et le divertissement, tout est question d'énergie et de rythme. Cuts dynamiques, zooms, sound design percutant et habillage graphique qui claque : le but est de créer un contenu fun et addictif qui reflète la personnalité du créateur.",
    thumbnail: '/thumbnails/ChatGPT Image 29 juin 2026, 13_47_44.png', // remplace par '/thumbnails/vlog.jpg'
    categories: ['Vlog', 'Divertissement', 'YouTube'],
    videos: [
      'https://www.youtube.com/watch?v=4mHebD23e3I&t=137s',
      'https://www.youtube.com/watch?v=A1YB5kYzp78',
      'https://www.youtube.com/watch?v=kZUhxMoTYJw',
    ],
    images: [],
  },
  {
    slug: 'jeux-video',
    title: 'Jeux Vidéo',
    tagline: 'Du gaming nerveux, lisible et spectaculaire.',
    description:
      "Le montage gaming exige du rythme et de la lisibilité. Je mets en valeur les meilleurs moments avec un montage nerveux, des effets percutants et un habillage qui renforce l'immersion, tout en gardant l'action toujours claire pour le spectateur.",
    thumbnail: '/thumbnails/ChatGPT Image 29 juin 2026, 13_39_14.png', // remplace par '/thumbnails/jeux-video.jpg'
    categories: ['Gaming', 'Montage', 'YouTube'],
    videos: [
      'https://www.youtube.com/watch?v=IJn93E69jjI',
      'https://www.youtube.com/watch?v=nS7Jha41FaI&t=18s',
      'https://www.youtube.com/watch?v=rfTROOyxXuw',
    ],
    images: [],
  },
  {
    slug: 'shorts',
    title: 'Format Short',
    tagline: 'Des verticales pensées pour scroller… et rester.',
    description:
      "Le format court ne pardonne pas : tout se joue dans la première seconde. Hook immédiat, rythme serré, sous-titres dynamiques et punchlines visuelles pour maximiser la rétention et le partage sur Shorts, Reels et TikTok.",
    thumbnail: '/thumbnails/ChatGPT Image 29 juin 2026, 15_34_56.png', // remplace par '/thumbnails/shorts.jpg'
    categories: ['Shorts', 'Vertical', 'Reels / TikTok'],
    orientation: 'vertical',
    videos: [
      // Colle ici tes liens YouTube Shorts (ou vidéos verticales)
      'https://youtube.com/shorts/hPm1Otj2Ee0?si=y3FPebdkGYfbEX6a',
      'https://youtube.com/shorts/WlQFZVW52ZU?si=0t89UdSnCBvFskZY',
      'https://youtube.com/shorts/NnqK4b3BCs0?si=dj-u5F_8NHweJjNs',
    ],
    images: [],
  },
];

/** Helpers */
export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return projects.map((p) => p.slug);
}
