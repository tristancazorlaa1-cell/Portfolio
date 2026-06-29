import { site } from '@/data/site';
import Reveal, { RevealItem } from './Reveal';

export default function Skills() {
  const { skills } = site;
  return (
    <section
      id="competences"
      className="relative scroll-mt-24 border-y border-ink-line/60 bg-ink-soft/40 py-24 md:py-32"
    >
      <div className="section">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-10 bg-accent" />
              {skills.title}
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
              Ce que j&apos;apporte à vos vidéos
            </h2>
            <p className="mt-5 text-lg text-zinc-400">{skills.text}</p>
          </div>
        </Reveal>

        <Reveal stagger className="grid gap-px overflow-hidden rounded-3xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.items.map((item, i) => (
            <RevealItem key={item.name}>
              <div className="group relative h-full bg-ink-card p-8 transition-colors duration-300 hover:bg-ink-soft">
                <span className="font-display text-sm font-bold text-accent/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent-gradient transition-all duration-500 group-hover:w-full" />
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap items-center gap-3">
          <span className="mr-2 text-sm text-zinc-500">Outils :</span>
          {skills.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-ink-line bg-ink-card px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-accent/40 hover:text-white"
            >
              {tool}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
