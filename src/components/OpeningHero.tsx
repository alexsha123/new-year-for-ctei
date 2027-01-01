import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { siteContent } from '../config/content';
import { FireworksCanvas } from './FireworksCanvas';

interface OpeningHeroProps {
  onOpenSurprise: () => void;
  hasOpened: boolean;
}

export function OpeningHero({ onOpenSurprise, hasOpened }: OpeningHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="opening"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-20 text-center"
    >
      {/* Ambient fireworks */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
        <FireworksCanvas active={true} />
      </div>

      {/* Soft radial aura behind title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.16)_0%,rgba(167,139,250,0.09)_45%,transparent_72%)] blur-2xl sm:h-[540px] sm:w-[540px]"
      />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f5d08a]/30 bg-[#f5d08a]/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#f5d08a] uppercase"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{siteContent.opening.eyebrow}</span>
        </motion.div>

        <h1 className="font-serif text-4xl leading-[1.15] font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
          <span className="bg-gradient-to-r from-[#fff7ed] via-[#fbcfe8] to-[#f5d08a] bg-clip-text text-transparent">
            {siteContent.opening.headline}
          </span>
        </h1>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-editorial mx-auto mt-6 max-w-xl text-xl leading-relaxed text-[#e9d5ff]/90 italic sm:text-2xl"
        >
          {siteContent.opening.subtitle}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={onOpenSurprise}
            className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#ec4899] via-[#a855f7] to-[#f59e0b] p-[1.5px] shadow-[0_0_38px_rgba(244,114,182,0.35)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="flex items-center gap-2.5 rounded-full bg-[#0b0d24]/90 px-8 py-4 text-sm font-medium tracking-wide text-white transition-colors duration-300 group-hover:bg-[#121333]/75 sm:text-base">
              <span>{siteContent.opening.buttonLabel}</span>
            </span>
          </button>

          {hasOpened && (
            <motion.a
              href="#love-letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              className="mt-2 inline-flex items-center gap-1 text-xs tracking-widest text-[#c4b5fd] uppercase hover:opacity-100"
            >
              <span>Scroll down</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </motion.a>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
