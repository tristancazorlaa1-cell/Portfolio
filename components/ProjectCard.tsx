'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import type { Project } from '@/data/projects';

const ease = [0.16, 1, 0.3, 1] as const;

interface ProjectCardProps {
  project: Project;
  index: number;
  /** carte large (occupe 2 colonnes) */
  featured?: boolean;
}

export default function ProjectCard({ project, index, featured }: ProjectCardProps) {
  // position de la lumière qui suit la souris
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,178,0,0.18), transparent 60%)`;

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease, delay: (index % 3) * 0.1 }}
      className={featured ? 'md:col-span-2' : ''}
    >
      <Link
        href={`/projects/${project.slug}`}
        onMouseMove={onMove}
        data-cursor="hover"
        className="group relative block overflow-hidden rounded-3xl border border-ink-line bg-ink-card transition-all duration-500 hover:border-white/15 hover:shadow-card"
      >
        {/* image */}
        <div className={`relative w-full overflow-hidden ${featured ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />

          {/* overlay sombre dégradé */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

          {/* spotlight qui suit la souris */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />

          {/* catégories en haut */}
          <div className="absolute left-5 top-5 flex flex-wrap gap-2">
            {project.categories.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* contenu bas — le titre remonte au hover */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <div className="flex items-end justify-between gap-4">
            <div className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 max-w-md text-sm text-zinc-400 opacity-0 transition-all duration-500 group-hover:opacity-100">
                {project.tagline}
              </p>
            </div>

            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
              <svg
                className="h-5 w-5 transition-transform duration-500 group-hover:rotate-0 -rotate-45"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
