import Link from 'next/link';
import { site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-ink-line/60 py-12">
      <div className="section flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
          {site.name}
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {site.contact.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 transition-colors hover:text-accent"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} {site.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
