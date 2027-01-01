import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import { siteContent } from '../config/content';

export function YearOfWishes() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const total = siteContent.wishes.items.length;
  const [revealedCount, setRevealedCount] = useState(0);
  const visibleCount = prefersReducedMotion ? total : revealedCount;

  useEffect(() => {
    if (prefersReducedMotion || !isInView || visibleCount >= total) return;

    const timer = window.setTimeout(
      () => {
        setRevealedCount((prev) => Math.min(total, prev + 1));
      },
      visibleCount === 0 ? 150 : 480,
    );

    return () => window.clearTimeout(timer);
  }, [isInView, visibleCount, total, prefersReducedMotion]);

  return (
    <section
      id="wishes"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#f5d08a] uppercase">
          {siteContent.wishes.sectionEyebrow}
        </p>
        <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
          {siteContent.wishes.sectionTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#e9d5ff]/75 sm:text-base">
          {siteContent.wishes.sectionSubtitle}
        </p>
      </motion.div>

      <div className="relative space-y-4 before:absolute before:top-4 before:bottom-4 before:left-6 before:w-px before:bg-gradient-to-b before:from-[#f472b6]/40 before:via-[#c4b5fd]/30 before:to-[#f5d08a]/40 sm:before:left-8">
        {siteContent.wishes.items.map((wish, idx) => {
          const isVisible = idx < visibleCount;

          return (
            <motion.div
              key={wish.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
              animate={
                isVisible
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0.15, x: -8 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-start gap-4 pl-1 sm:gap-6"
            >
              <div
                className={`relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-500 sm:h-12 sm:w-12 sm:text-sm ${
                  isVisible
                    ? 'border-[#f5d08a]/50 bg-[#1a1338] text-[#f5d08a] shadow-[0_0_20px_rgba(245,208,138,0.25)]'
                    : 'border-white/10 bg-[#0b0d24] text-white/30'
                }`}
              >
                {isVisible ? wish.number : <Sparkles className="h-3.5 w-3.5" />}
              </div>

              <div className="midnight-glass flex-1 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-medium text-white sm:text-2xl">
                    {wish.title}
                  </h3>
                  {isVisible && (
                    <span className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f472b6]/15 text-[#f9a8d4] sm:flex">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#e9d5ff]/85 sm:text-base">
                  {wish.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {visibleCount < total && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setRevealedCount(total)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5d08a]/30 bg-[#f5d08a]/10 px-5 py-2.5 text-xs font-medium text-[#f5d08a] transition hover:bg-[#f5d08a]/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Reveal all wishes</span>
          </button>
        </div>
      )}
    </section>
  );
}
