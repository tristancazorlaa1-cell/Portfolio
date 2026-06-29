import { site } from '@/data/site';
import Reveal, { RevealItem } from './Reveal';

export default function About() {
  const { about } = site;
  return (
    <section id="a-propos" className="section scroll-mt-24 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal direction="right" className="md:col-span-5">
          <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-10 bg-accent" />
            {about.title}
          </p>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl text-balance">
            Le montage au service de la <span className="text-accent-gradient">narration</span>.
          </h2>
        </Reveal>

        <div className="md:col-span-7">
          <Reveal stagger className="space-y-6">
            {about.paragraphs.map((p, i) => (
              <RevealItem key={i}>
                <p className="text-lg leading-relaxed text-zinc-400">{p}</p>
              </RevealItem>
            ))}
          </Reveal>

          <Reveal stagger className="mt-12 grid grid-cols-3 gap-6 border-t border-ink-line pt-10">
            {about.stats.map((s) => (
              <RevealItem key={s.label}>
                <div>
                  <div className="font-display text-3xl font-extrabold text-white md:text-5xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-sm text-zinc-500">{s.label}</div>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
