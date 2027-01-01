import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Feather, RotateCcw, FastForward } from 'lucide-react';
import { siteContent } from '../config/content';

export function LoveLetter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const fullText = useMemo(
    () => siteContent.loveLetter.paragraphs.join('\n\n'),
    [],
  );

  const [charCount, setCharCount] = useState(0);
  const [typingActive, setTypingActive] = useState(false);

  const effectiveCharCount = prefersReducedMotion ? fullText.length : charCount;
  const isFinished = effectiveCharCount >= fullText.length;
  const isTyping = !prefersReducedMotion && !isFinished && (typingActive || (isInView && charCount === 0));

  useEffect(() => {
    if (!isTyping) return;

    const currentChar = fullText[effectiveCharCount];
    const delay =
      currentChar === '\n'
        ? 180
        : currentChar === '.' || currentChar === ','
          ? 90
          : 22;

    const timer = window.setTimeout(() => {
      setTypingActive(true);
      setCharCount((prev) => prev + 1);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isTyping, effectiveCharCount, fullText]);

  const displayedParagraphs = fullText.slice(0, effectiveCharCount).split('\n\n');

  const handleShowAll = () => {
    setTypingActive(false);
    setCharCount(fullText.length);
  };

  const handleReplay = () => {
    setCharCount(0);
    setTypingActive(true);
  };

  return (
    <section
      id="love-letter"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mb-10 text-center"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#f5d08a] uppercase">
          {siteContent.loveLetter.sectionEyebrow}
        </p>
        <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
          {siteContent.loveLetter.sectionTitle}
        </h2>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="midnight-glass relative overflow-hidden rounded-3xl p-7 sm:p-12 md:p-14"
      >
        {/* Subtle wax-seal / feather header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div className="flex items-center gap-2.5 text-sm text-[#e9d5ff]/85">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f472b6]/15 text-[#f9a8d4]">
              <Feather className="h-4 w-4" />
            </span>
            <span className="font-editorial text-lg italic">
              For {siteContent.recipientName}
            </span>
          </div>
          <span className="text-xs tracking-widest text-[#c4b5fd]/70 uppercase">
            {siteContent.loveLetter.dateLabel}
          </span>
        </div>

        {/* Letter body */}
        <div className="font-editorial min-h-[340px] space-y-5 text-xl leading-[1.75] text-[#f8f5ff]/95 sm:text-2xl">
          {displayedParagraphs.map((paragraph, idx) => {
            const isLastVisible = idx === displayedParagraphs.length - 1;
            const isSignOff =
              paragraph.startsWith('With love') || paragraph.startsWith('Dear Ctei');

            return (
              <p
                key={idx}
                className={
                  isSignOff
                    ? 'font-serif text-[#f9a8d4]'
                    : 'text-[#f3eefc]/95'
                }
              >
                {paragraph}
                {!isFinished && isLastVisible && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-[#f5d08a] align-middle"
                  />
                )}
              </p>
            );
          })}
        </div>

        {/* Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-6">
          {!isFinished ? (
            <button
              type="button"
              onClick={handleShowAll}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#e9d5ff] transition hover:border-[#f472b6]/40 hover:bg-white/10"
            >
              <FastForward className="h-3.5 w-3.5" />
              <span>{siteContent.loveLetter.skipLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#e9d5ff] transition hover:border-[#f5d08a]/40 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{siteContent.loveLetter.replayLabel}</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
