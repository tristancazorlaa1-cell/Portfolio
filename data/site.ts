/**
 * Configuration globale du site.
 * Modifie ici ton nom, tes textes, tes liens de contact et tes compétences.
 */

export const site = {
  name: 'Tristan Cazorla',
  role: 'Video Editor',
  url: 'https://tristancazorla.com', // change par ton vrai domaine
  hero: {
    title: 'Tristan Cazorla',
    subtitle: 'Video Editor',
    text: "Je transforme des idées en vidéos captivantes grâce au storytelling, au rythme et à une direction artistique pensée pour retenir l'attention.",
    cta: 'Voir mes projets',
  },
  about: {
    title: 'À propos',
    paragraphs: [
      "Monteur vidéo spécialisé dans le contenu YouTube, je travaille le storytelling, le rythme et la direction artistique pour créer des vidéos qui retiennent l'attention de la première à la dernière seconde.",
      "Storytelling, vlog, divertissement, gaming — j'adapte le montage à l'identité de chaque créateur pour maximiser la rétention et l'impact émotionnel.",
    ],
    stats: [
      { value: '+5 ans', label: "d'expérience" },
    ],
  },
  skills: {
    title: 'Compétences',
    text: 'Les outils et savoir-faire que je mets au service de chaque projet.',
    items: [
      { name: 'Storytelling', detail: "Construire une narration qui capte et retient." },
      { name: 'Rythme & Montage', detail: 'Cuts dynamiques pensés pour la rétention.' },
      { name: 'Sound Design', detail: 'Mixage, SFX et musique au service de l’émotion.' },
      { name: 'Motion Design', detail: 'Animations et habillage graphique sur mesure.' },
      { name: 'Direction Artistique', detail: 'Une identité visuelle forte par projet.' },
    ],
    tools: ['Premiere Pro', 'After Effects', 'Photoshop', 'Audition'],
  },
  contact: {
    title: 'Travaillons ensemble',
    text: "Un projet en tête ? Parlons-en. Je réponds rapidement.",
    email: 'tristan.cazorlaa1@gmail.com',
    socials: [
      { label: 'YouTube', href: 'https://www.youtube.com/@kibosakuga4302' },
      { label: 'Instagram', href: 'https://www.instagram.com/tristan_czrl_?igsh=MXhtOHpsazVyM3ZxZQ%3D%3D&utm_source=qr' },
    ],
  },
} as const;

export type Site = typeof site;
