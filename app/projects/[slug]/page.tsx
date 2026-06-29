import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllSlugs, getProjectBySlug } from '@/data/projects';
import { site } from '@/data/site';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import Gallery from '@/components/Gallery';
import Reveal from '@/components/Reveal';
import Image from 'next/image';

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Projet introuvable' };
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.description,
      images: [{ url: project.thumbnail, width: 1200, height: 630, alt: project.title }],
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const isVertical = project.orientation === 'vertical';

  return (
    <article className="pb-24 pt-28 md:pt-36">
      {/* En-tête */}
      <header className="section">
        <Reveal>
          <Link
            href="/#projets"
            className="group mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Tous les projets
          </Link>

          <div className="flex flex-wrap gap-2">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-ink-line bg-ink-card px-3 py-1 text-xs font-medium text-accent"
              >
                {cat}
              </span>
            ))}
          </div>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tightest md:text-8xl text-balance">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-zinc-400">
            {project.description}
          </p>
        </Reveal>
      </header>

      {/* Visuel d'en-tête */}
      <Reveal className="section mt-12 md:mt-16">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-ink-line shadow-card md:aspect-[16/7]">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      </Reveal>

      {/* Contenu libre ordonné (blocks) */}
      {project.blocks && project.blocks.length > 0 && (
        <div className="section mt-20 space-y-16">
          {project.blocks.map((block, i) => {
            if (block.type === 'text') {
              return (
                <Reveal key={i} className="mx-auto max-w-3xl">
                  {block.title && (
                    <h2 className="mb-4 font-display text-2xl font-bold md:text-3xl">
                      {block.title}
                    </h2>
                  )}
                  <p className="text-lg leading-relaxed text-zinc-300">{block.content}</p>
                </Reveal>
              );
            }
            if (block.type === 'video') {
              return (
                <Reveal key={i} className={isVertical ? 'mx-auto max-w-xs' : 'mx-auto max-w-4xl'}>
                  <YouTubeEmbed url={block.url} caption={block.caption} vertical={isVertical} />
                </Reveal>
              );
            }
            return (
              <Reveal key={i} className="mx-auto max-w-4xl">
                <figure>
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-ink-line">
                    <Image src={block.src} alt={block.alt || ''} fill sizes="900px" className="object-cover" />
                  </div>
                  {block.caption && (
                    <figcaption className="mt-3 text-center text-sm text-zinc-500">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* Vidéos YouTube */}
      {project.videos.length > 0 && (
        <section className="section mt-24">
          <Reveal>
            <h2 className="mb-10 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
              Vidéos
            </h2>
          </Reveal>
          <div
            className={
              isVertical
                ? 'grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4'
                : 'grid gap-8 lg:grid-cols-2'
            }
          >
            {project.videos.map((url, i) => (
              <Reveal key={url + i} delay={(i % 2) * 0.1}>
                <YouTubeEmbed url={url} vertical={isVertical} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Galerie d'images */}
      {project.images && project.images.length > 0 && (
        <section className="section mt-24">
          <Reveal>
            <h2 className="mb-10 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
              Galerie
            </h2>
          </Reveal>
          <Gallery images={project.images} />
        </section>
      )}

      {/* CTA bas de page */}
      <section className="section mt-28">
        <Reveal className="rounded-3xl border border-ink-line bg-ink-card p-10 text-center md:p-16">
          <h2 className="font-display text-3xl font-extrabold md:text-5xl text-balance">
            Un projet similaire en tête ?
          </h2>
          <Link
            href="/#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition-colors hover:bg-accent"
          >
            Travaillons ensemble
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </Reveal>
      </section>
    </article>
  );
}
