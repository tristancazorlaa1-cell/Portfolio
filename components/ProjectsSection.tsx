import { getAllProjects } from '@/data/projects';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

export default function ProjectsSection() {
  const projects = getAllProjects();

  return (
    <section id="projets" className="section scroll-mt-24 py-24 md:py-32">
      <Reveal>
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-10 bg-accent" />
              Sélection
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
              Projets
            </h2>
          </div>
          <p className="max-w-md text-zinc-400 md:text-right">
            Chaque projet est pensé pour captiver. Clique pour découvrir les vidéos
            et la direction artistique.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            featured={i === 0}
          />
        ))}
      </div>
    </section>
  );
}
