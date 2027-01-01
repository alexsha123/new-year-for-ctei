import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Heart, Sparkles, X } from 'lucide-react';
import { siteContent } from '../config/content';

export function OurMemories() {
  const prefersReducedMotion = useReducedMotion();
  const items = siteContent.memories.items;

  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const touchStartX = useRef<number | null>(null);

  const activeMemory = activeIndex !== null ? items[activeIndex] : null;

  const markBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const markLoaded = (id: string) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length,
    );
  }, [items.length]);

  const closeViewer = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeViewer();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeViewer, goNext, goPrev]);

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
        <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.25em] text-[#c4b5fd] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#f5d08a]" />
          <span>{siteContent.memories.sectionEyebrow}</span>
        </p>
        <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
          {siteContent.memories.sectionTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#e9d5ff]/75 sm:text-base">
          {siteContent.memories.sectionSubtitle}
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((memory, idx) => {
          const isFallback = Boolean(brokenImages[memory.id]);
          const isLoaded = Boolean(loadedImages[memory.id]);

          return (
            <motion.button
              key={memory.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View memory: ${memory.caption}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="midnight-glass group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/12 p-3 text-left transition-all duration-300 hover:border-[#f472b6]/40 hover:shadow-[0_22px_50px_-14px_rgba(244,114,182,0.35)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#0d0f29]">
                {!isFallback ? (
                  <>
                    <img
                      src={memory.src}
                      alt={memory.caption}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => markLoaded(memory.id)}
                      onError={() => markBroken(memory.id)}
                      className={`h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-105 ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070818]/75 via-transparent to-[#070818]/20 opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                    />
                  </>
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

                <span className="absolute top-3 left-3 rounded-full border border-[#f5d08a]/25 bg-[#070818]/70 px-3 py-1 text-[11px] font-medium tracking-wider text-[#f5d08a] uppercase backdrop-blur-md">
                  {memory.dateLabel}
                </span>
              </div>

              <div className="flex items-start justify-between gap-2 px-2 pt-4 pb-2">
                <div>
                  <p className="font-editorial text-lg leading-snug font-medium text-white">
                    {memory.caption}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#e9d5ff]/65">
                    {memory.note}
                  </p>
                </div>
                <Heart className="mt-1 h-4 w-4 shrink-0 text-[#f472b6]/70 transition-colors group-hover:fill-[#f472b6] group-hover:text-[#f472b6]" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Fullscreen Photo Viewer (portaled to body to sit above all page stacking contexts) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeMemory && activeIndex !== null && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={activeMemory.caption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeViewer}
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const delta = endX - touchStartX.current;
                  touchStartX.current = null;
                  if (delta > 45) goPrev();
                  else if (delta < -45) goNext();
                }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040510]/94 p-3 backdrop-blur-lg sm:p-6"
              >
                {/* Top bar */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mb-3 flex w-full max-w-4xl items-center justify-between px-1"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full border border-[#f5d08a]/30 bg-[#f5d08a]/10 px-3 py-1 text-xs font-medium tracking-wider text-[#f5d08a] uppercase">
                      {activeMemory.dateLabel}
                    </span>
                    <span className="text-xs text-[#c4b5fd]/80">
                      {activeIndex + 1} / {items.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={closeViewer}
                    aria-label="Close memory preview"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Image stage with prev/next buttons */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex w-full max-w-4xl flex-1 items-center justify-center overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-2 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#070818]/75 text-white backdrop-blur-md transition hover:border-[#f472b6]/50 hover:bg-[#070818] active:scale-95 sm:left-4 sm:h-12 sm:w-12"
                  >
                    <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMemory.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.97 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.97 }
                      }
                      transition={{ duration: 0.25 }}
                      className="flex max-h-[68vh] w-full items-center justify-center px-12 sm:max-h-[72vh] sm:px-16"
                    >
                      {!brokenImages[activeMemory.id] ? (
                        <img
                          src={activeMemory.src}
                          alt={activeMemory.caption}
                          className="max-h-[68vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain shadow-[0_25px_70px_rgba(0,0,0,0.75)] sm:max-h-[72vh]"
                        />
                      ) : (
                        <div
                          className={`flex h-[50vh] w-full max-w-md flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${activeMemory.fallbackGradient} p-8 text-center`}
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
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-2 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#070818]/75 text-white backdrop-blur-md transition hover:border-[#f472b6]/50 hover:bg-[#070818] active:scale-95 sm:right-4 sm:h-12 sm:w-12"
                  >
                    <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                </div>

                {/* Caption & dots */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 max-w-xl px-4 text-center"
                >
                  <p className="font-serif text-xl text-white sm:text-2xl">
                    {activeMemory.caption}
                  </p>
                  <p className="font-editorial mt-1.5 text-lg text-[#e9d5ff]/85 italic sm:text-xl">
                    “{activeMemory.note}”
                  </p>

                  <div className="mt-4 flex items-center justify-center gap-2">
                    {items.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to photo ${idx + 1}: ${item.caption}`}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          idx === activeIndex
                            ? 'w-7 bg-[#f472b6]'
                            : 'w-2 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
