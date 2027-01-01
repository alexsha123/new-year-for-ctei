import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { siteContent } from '../config/content';

export function LittleUniverse() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(
    siteContent.universe.stars[0].id,
  );

  const selectedStar =
    siteContent.universe.stars.find((s) => s.id === selectedId) ??
    siteContent.universe.stars[0];

  return (
    <section
      id="universe"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#c4b5fd] uppercase">
          {siteContent.universe.sectionEyebrow}
        </p>
        <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
          {siteContent.universe.sectionTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#e9d5ff]/75 sm:text-base">
          {siteContent.universe.sectionSubtitle}
        </p>
      </motion.div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Interactive Constellation Map */}
        <div className="midnight-glass relative h-[340px] overflow-hidden rounded-3xl sm:h-[420px] lg:col-span-7">
          {/* Nebula glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.22),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(244,114,182,0.18),transparent_50%)]"
          />

          {/* Constellation SVG lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {siteContent.universe.stars.map((star, idx) => {
              const next = siteContent.universe.stars[idx + 1];
              if (!next) return null;
              return (
                <line
                  key={`${star.id}-${next.id}`}
                  x1={star.x}
                  y1={star.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="rgba(233, 213, 255, 0.2)"
                  strokeWidth="0.35"
                  strokeDasharray="1.2 1.2"
                />
              );
            })}
          </svg>

          {/* Interactive star nodes */}
          {siteContent.universe.stars.map((star) => {
            const isSelected = star.id === selectedStar.id;
            const sizeClasses =
              star.size === 'lg'
                ? 'h-11 w-11'
                : star.size === 'md'
                  ? 'h-9 w-9'
                  : 'h-8 w-8';

            return (
              <button
                key={star.id}
                type="button"
                onClick={() => setSelectedId(star.id)}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                aria-label={`Select star: ${star.title}`}
                aria-pressed={isSelected}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 focus:outline-none ${sizeClasses} ${
                  isSelected ? 'scale-115' : 'hover:scale-110'
                }`}
              >
                <span
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#f5d08a]/30 ring-2 ring-[#f5d08a] shadow-[0_0_26px_rgba(245,208,138,0.85)]'
                      : 'bg-[#e9d5ff]/15 ring-1 ring-[#e9d5ff]/40 group-hover:bg-[#f472b6]/25 group-hover:ring-[#f472b6]'
                  }`}
                />
                <span className="relative flex h-full w-full items-center justify-center">
                  <Star
                    className={`h-4 w-4 transition-colors ${
                      isSelected
                        ? 'fill-[#f5d08a] text-[#f5d08a]'
                        : 'fill-[#e9d5ff]/70 text-[#e9d5ff]'
                    }`}
                  />
                </span>
                <span className="pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#070818]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#f8f5ff]/90 opacity-90 sm:text-xs">
                  {star.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Star Note */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedStar.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="midnight-glass rounded-3xl p-7 sm:p-9"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5d08a]/25 bg-[#f5d08a]/10 px-3 py-1 text-xs font-medium text-[#f5d08a]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{selectedStar.subtitle}</span>
              </div>

              <h3 className="font-serif mt-4 text-2xl font-semibold text-white sm:text-3xl">
                {selectedStar.title}
              </h3>

              <p className="font-editorial mt-4 text-xl leading-relaxed text-[#f3eefc]/90 sm:text-2xl">
                “{selectedStar.message}”
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {siteContent.universe.stars.map((star) => (
                  <button
                    key={star.id}
                    type="button"
                    onClick={() => setSelectedId(star.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs transition ${
                      star.id === selectedStar.id
                        ? 'bg-[#f472b6]/25 text-[#fbcfe8] ring-1 ring-[#f472b6]/60'
                        : 'bg-white/5 text-[#c4b5fd]/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {star.title}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
