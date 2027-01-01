import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { AmbientSky } from './components/AmbientSky';
import { MusicPlayer } from './components/MusicPlayer';
import { OpeningHero } from './components/OpeningHero';
import { LoveLetter } from './components/LoveLetter';
import { LittleUniverse } from './components/LittleUniverse';
import { ReasonsILoveYou } from './components/ReasonsILoveYou';
import { YearOfWishes } from './components/YearOfWishes';
import { OurMemories } from './components/OurMemories';
import { PromiseSection } from './components/PromiseSection';
import { FinalSurprise } from './components/FinalSurprise';
import { siteContent } from './config/content';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [introTimerDone, setIntroTimerDone] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const isIntroReady = Boolean(prefersReducedMotion) || introTimerDone;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setTimeout(() => setIntroTimerDone(true), 650);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const handleOpenSurprise = () => {
    setHasOpened(true);
    setIsMusicPlaying(true);

    // Smoothly scroll into the love letter after revealing the main experience
    window.setTimeout(() => {
      const target = document.getElementById('love-letter');
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }, 140);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#f8f5ff]">
      {/* Subtle loading/intro veil */}
      <AnimatePresence>
        {!isIntroReady && (
          <motion.div
            key="intro-veil"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060714]"
          >
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f472b6]/15 text-[#f9a8d4]"
            >
              <Heart className="h-6 w-6 fill-[#f472b6] text-[#f472b6]" />
            </motion.div>
            <p className="font-editorial mt-4 text-lg italic tracking-wide text-[#e9d5ff]/85">
              For {siteContent.recipientName}…
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient stars, parallax, and floating hearts */}
      <AmbientSky />

      {/* Music toggle */}
      <MusicPlayer
        isPlaying={isMusicPlaying}
        onToggle={() => setIsMusicPlaying((prev) => !prev)}
      />

      {/* Full-screen Opening Experience */}
      <main className="relative z-10">
        <OpeningHero
          onOpenSurprise={handleOpenSurprise}
          hasOpened={hasOpened}
        />

        {/* Main interactive experience revealed on click */}
        <AnimatePresence>
          {hasOpened && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            >
              <LoveLetter />
              <LittleUniverse />
              <ReasonsILoveYou />
              <YearOfWishes />
              <OurMemories />
              <PromiseSection />
              <FinalSurprise />

              <footer className="relative z-10 border-t border-white/10 px-5 py-10 text-center">
                <p className="font-editorial text-lg italic text-[#e9d5ff]/80">
                  Made with ❤️ for {siteContent.recipientName} • Happy New Year{' '}
                  {siteContent.year}
                </p>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
