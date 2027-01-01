import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { siteContent } from '../config/content';

export function PromiseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="promise"
      className="relative z-10 mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-3xl border border-[#f5d08a]/25 bg-gradient-to-b from-[#171236]/80 via-[#120d29]/90 to-[#0a0b1e]/95 px-7 py-14 text-center shadow-[0_30px_80px_-25px_rgba(245,208,138,0.16)] sm:px-14 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#f5d08a]/70 to-transparent"
        />

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f5d08a]/30 bg-[#f5d08a]/10 px-4 py-1.5 text-xs font-medium tracking-[0.22em] text-[#f5d08a] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{siteContent.promise.sectionEyebrow}</span>
        </div>

        <blockquote className="font-editorial mx-auto max-w-2xl text-2xl leading-relaxed text-[#fff7ed] italic sm:text-3xl md:text-[2rem]">
          “{siteContent.promise.quote}”
        </blockquote>

        <p className="font-serif mt-8 text-base font-medium tracking-wide text-[#f9a8d4] sm:text-lg">
          {siteContent.promise.signature}
        </p>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#f472b6]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
