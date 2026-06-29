import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center justify-center px-6">
      <div className="text-center">
        <p className="font-display text-8xl font-extrabold text-accent-gradient md:text-9xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold md:text-3xl">Page introuvable</h1>
        <p className="mt-3 text-zinc-400">Cette page n&apos;existe pas ou a été déplacée.</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-accent"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
