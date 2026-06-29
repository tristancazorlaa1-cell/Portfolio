'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getYouTubeId, getYouTubeEmbedUrl, getYouTubeThumbnail } from '@/lib/youtube';

/**
 * Lecteur YouTube léger : affiche d'abord la miniature (facade),
 * charge l'iframe seulement au clic → meilleures performances / Lighthouse.
 */
export default function YouTubeEmbed({
  url,
  caption,
  vertical = false,
}: {
  url: string;
  caption?: string;
  /** affichage vertical 9:16 pour les Shorts / Reels */
  vertical?: boolean;
}) {
  const [active, setActive] = useState(false);
  const id = getYouTubeId(url);
  const embed = getYouTubeEmbedUrl(url);
  const thumb = getYouTubeThumbnail(url);

  const ratio = vertical ? 'aspect-[9/16]' : 'aspect-video';

  if (!id || !embed) {
    return (
      <div
        className={`flex ${ratio} w-full items-center justify-center rounded-2xl border border-ink-line bg-ink-card text-center text-sm text-zinc-500`}
      >
        Lien YouTube invalide
      </div>
    );
  }

  return (
    <figure className="w-full">
      <div
        className={`group relative ${ratio} w-full overflow-hidden rounded-2xl border border-ink-line bg-black shadow-card`}
      >
        {active ? (
          <iframe
            src={`${embed}&autoplay=1`}
            title="Lecteur vidéo YouTube"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            data-cursor="hover"
            aria-label="Lire la vidéo"
            className="absolute inset-0 h-full w-full"
          >
            {thumb && (
              <Image
                src={thumb}
                alt={caption || 'Miniature de la vidéo'}
                fill
                sizes="(max-width: 768px) 100vw, 900px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
            <span className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/20" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-black shadow-glow transition-transform duration-300 group-hover:scale-110">
              <svg className="ml-1 h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      {caption && <figcaption className="mt-3 text-center text-sm text-zinc-500">{caption}</figcaption>}
    </figure>
  );
}
