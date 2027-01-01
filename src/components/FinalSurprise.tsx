import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Gift, Heart, PartyPopper, Sparkles } from 'lucide-react';
import { siteContent } from '../config/content';
import { FireworksCanvas } from './FireworksCanvas';

export function FinalSurprise() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpened, setIsOpened] = useState(false);
  const [burstCount, setBurstCount] = useState(0);

  const handleOpen = () => {
    setIsOpened(true);
    setBurstCount((c) => c + 1);
  };

  const handleCelebrateAgain = () => {
    setBurstCount((c) => c + 1);
  };

  return (
    <section
      id="final-surprise"
      className="relative z-10 overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Celebratory fireworks overlay when opened */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <FireworksCanvas active={isOpened} burstTrigger={burstCount} />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#f9a8d4] uppercase">
          {siteContent.finalSurprise.sectionEyebrow}
        </p>
        <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
          {siteContent.finalSurprise.sectionTitle}
        </h2>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              <motion.div
                key="gift-closed"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.45 }}
                className="midnight-glass mx-auto flex max-w-md flex-col items-center rounded-3xl p-9 sm:p-12"
              >
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.07, rotate: [0, -3, 3, 0] }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Open final surprise gift box"
                  className="group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-3xl bg-gradient-to-br from-[#f472b6]/30 via-[#a855f7]/25 to-[#f5d08a]/30 ring-1 ring-[#f5d08a]/40 shadow-[0_0_45px_rgba(244,114,182,0.3)]"
                >
                  <Gift className="h-12 w-12 text-[#f5d08a] transition-transform duration-300 group-hover:scale-110" />
                  <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-[#f9a8d4]" />
                </motion.button>

                <p className="mt-6 text-sm text-[#e9d5ff]/85 sm:text-base">
                  {siteContent.finalSurprise.closedPrompt}
                </p>

                <button
                  type="button"
                  onClick={handleOpen}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#ec4899] to-[#a855f7] px-7 py-3 text-sm font-medium text-white shadow-[0_0_28px_rgba(236,72,153,0.4)] transition hover:brightness-110 active:scale-95"
                >
                  <span>{siteContent.finalSurprise.buttonLabel}</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="gift-opened"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="midnight-glass mx-auto rounded-3xl border border-[#f5d08a]/30 p-8 sm:p-12"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#f472b6]/20 text-[#f9a8d4]">
                  <Heart className="h-7 w-7 fill-[#f472b6] text-[#f472b6]" />
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#fff7ed] sm:text-4xl">
                  {siteContent.finalSurprise.revealedTitle}
                </h3>

                <p className="font-editorial mx-auto mt-5 max-w-xl text-xl leading-relaxed text-[#f3eefc]/95 sm:text-2xl">
                  {siteContent.finalSurprise.revealedMessage}
                </p>

                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={handleCelebrateAgain}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5d08a]/35 bg-[#f5d08a]/15 px-5 py-2.5 text-xs font-medium text-[#f5d08a] transition hover:bg-[#f5d08a]/25 sm:text-sm"
                  >
                    <PartyPopper className="h-4 w-4" />
                    <span>{siteContent.finalSurprise.replayFireworksLabel}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
