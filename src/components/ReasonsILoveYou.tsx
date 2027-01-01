import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { siteContent, type LoveReason } from '../config/content';

const accentStyles: Record<
  LoveReason['accent'],
  { border: string; badge: string; glow: string }
> = {
  pink: {
    border: 'border-[#f472b6]/30 hover:border-[#f472b6]/60',
    badge: 'bg-[#f472b6]/15 text-[#f9a8d4]',
    glow: 'from-[#f472b6]/15 to-transparent',
  },
  lavender: {
    border: 'border-[#c4b5fd]/30 hover:border-[#c4b5fd]/60',
    badge: 'bg-[#c4b5fd]/15 text-[#e9d5ff]',
    glow: 'from-[#a78bfa]/15 to-transparent',
  },
  gold: {
    border: 'border-[#f5d08a]/30 hover:border-[#f5d08a]/60',
    badge: 'bg-[#f5d08a]/15 text-[#f5d08a]',
    glow: 'from-[#f5d08a]/15 to-transparent',
  },
};

export function ReasonsILoveYou() {
  const prefersReducedMotion = useReducedMotion();
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="reasons"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#f9a8d4] uppercase">
          {siteContent.reasons.sectionEyebrow}
        </p>
        <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
          {siteContent.reasons.sectionTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#e9d5ff]/75 sm:text-base">
          {siteContent.reasons.sectionSubtitle}
        </p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {siteContent.reasons.cards.map((card, index) => {
          const isFlipped = Boolean(flippedIds[card.id]);
          const styles = accentStyles[card.accent];

          return (
            <motion.div
              key={card.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="perspective-1000 h-64 sm:h-72"
            >
              <button
                type="button"
                onClick={() => toggleCard(card.id)}
                aria-pressed={isFlipped}
                aria-label={`${card.frontLabel} — ${isFlipped ? 'hide message' : 'reveal message'}`}
                className="relative h-full w-full cursor-pointer text-left focus:outline-none"
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div
                    className={`midnight-glass backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition-colors ${styles.border}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${styles.glow} blur-2xl`}
                    />

                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${styles.badge}`}
                      >
                        {card.frontLabel}
                      </span>
                      <Heart className="h-4 w-4 text-[#f9a8d4]/75" />
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl font-medium text-white">
                        {card.title}
                      </h3>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-wider text-[#c4b5fd]/75 uppercase">
                        <Sparkles className="h-3.5 w-3.5 text-[#f5d08a]" />
                        <span>Tap to reveal</span>
                      </p>
                    </div>
                  </div>

                  {/* Back */}
                  <div
                    className={`midnight-glass backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border p-7 ${styles.border}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium tracking-widest text-[#f5d08a] uppercase">
                        For {siteContent.recipientName}
                      </span>
                      <Heart className="h-4 w-4 fill-[#f472b6] text-[#f472b6]" />
                    </div>

                    <p className="font-editorial text-xl leading-relaxed text-[#f8f5ff]/95 sm:text-2xl">
                      “{card.message}”
                    </p>

                    <span className="text-xs text-[#c4b5fd]/70">
                      Tap to flip back
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
