'use client';

import { motion } from 'framer-motion';
import { site } from '@/data/site';
import Reveal from './Reveal';

export default function Contact() {
  const { contact } = site;
  return (
    <section id="contact" className="section scroll-mt-24 py-24 md:py-36">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-ink-line bg-ink-card px-6 py-16 text-center md:px-16 md:py-24">
        {/* halo */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]" />

        <p className="relative mb-4 text-sm font-medium uppercase tracking-[0.25em] text-accent">
          Contact
        </p>
        <h2 className="relative font-display text-4xl font-extrabold leading-tight tracking-tight md:text-7xl text-balance">
          {contact.title}
        </h2>
        <p className="relative mx-auto mt-6 max-w-xl text-lg text-zinc-400">{contact.text}</p>

        <motion.a
          href={`mailto:${contact.email}`}
          data-cursor="hover"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="relative mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-base font-semibold text-black transition-colors hover:bg-accent"
        >
          {contact.email}
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.a>

        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {contact.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
