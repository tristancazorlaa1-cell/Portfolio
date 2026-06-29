'use client';

import { motion } from 'framer-motion';

/**
 * Fond légèrement animé : deux halos colorés flous qui dérivent lentement,
 * + une grille subtile. Très discret, jamais kitsch.
 */
export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* base */}
      <div className="absolute inset-0 bg-ink" />

      {/* halo accent haut-gauche */}
      <motion.div
        className="absolute -left-40 -top-40 h-[55vw] w-[55vw] rounded-full bg-accent/[0.12] blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* halo orange bas-droite */}
      <motion.div
        className="absolute -bottom-52 -right-40 h-[50vw] w-[50vw] rounded-full bg-accent-deep/[0.10] blur-[130px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* grille fine */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55))]" />
    </div>
  );
}
