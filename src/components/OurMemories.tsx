import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Camera, Heart, X } from 'lucide-react';
import { siteContent, type PhotoMemory } from '../config/content';

export function OurMemories() {
  const prefersReducedMotion = useReducedMotion();
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [activeMemory, setActiveMemory] = useState<PhotoMemory | null>(null);

  const markBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="memories"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#c4b5fd] uppercase">
          {siteContent.memories.sectionEyebrow}
        </p>
        <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
          {siteContent.memories.sectionTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#e9d5ff]/75 sm:text-base">
          {siteContent.memories.sectionSubtitle}
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {siteContent.memories.items.map((memory, idx) => {
          const isFallback = Boolean(brokenImages[memory.id]);

          return (
            <motion.button
              key={memory.id}
              type="button"
              onClick={() => setActiveMemory(memory)}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="midnight-glass group flex cursor-pointer flex-col overflow-hidden rounded-3xl p-3 text-left transition-shadow hover:shadow-[0_18px_45px_-12px_rgba(244,114,182,0.3)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                {!isFallback ? (
                  <img
                    src={memory.src}
                    alt={memory.caption}
                    loading="lazy"
                    onError={() => markBroken(memory.id)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${memory.fallbackGradient} p-6 text-center`}
                  >
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#f9a8d4]">
                      <Camera className="h-5 w-5" />
                    </div>
                    <p className="font-editorial text-lg italic text-white/90">
                      {memory.dateLabel}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#e9d5ff]/75">
                      {memory.note}
                    </p>
                  </div>
                )}

                <span className="absolute top-3 left-3 rounded-full bg-[#070818]/70 px-3 py-1 text-[11px] font-medium tracking-wider text-[#f5d08a] uppercase backdrop-blur-md">
                  {memory.dateLabel}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 px-2 pt-4 pb-2">
                <p className="font-editorial text-lg font-medium text-white">
                  {memory.caption}
                </p>
                <Heart className="h-4 w-4 shrink-0 text-[#f472b6]/70 transition-colors group-hover:fill-[#f472b6] group-hover:text-[#f472b6]" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040510]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="midnight-glass relative w-full max-w-lg overflow-hidden rounded-3xl p-4 sm:p-5"
            >
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                aria-label="Close memory preview"
                className="absolute top-5 right-5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#070818]/75 text-white transition hover:bg-[#070818]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl">
                {!brokenImages[activeMemory.id] ? (
                  <img
                    src={activeMemory.src}
                    alt={activeMemory.caption}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${activeMemory.fallbackGradient} p-8 text-center`}
                  >
                    <Camera className="mb-4 h-8 w-8 text-[#f9a8d4]" />
                    <p className="font-serif text-2xl text-white">
                      {activeMemory.caption}
                    </p>
                    <p className="mt-3 max-w-xs text-sm text-[#e9d5ff]/80">
                      {activeMemory.note}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 px-2 pb-1 text-center">
                <p className="text-xs tracking-widest text-[#f5d08a] uppercase">
                  {activeMemory.dateLabel}
                </p>
                <p className="font-editorial mt-1 text-2xl text-white">
                  {activeMemory.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
