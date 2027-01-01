import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteContent } from '../config/content';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Plays a locally supplied audio file from `siteContent.music.audioSrc` with
 * soft fade-in/fade-out, and gracefully falls back to a gentle Web Audio API
 * midnight music-box melody if no audio file has been added yet.
 */
export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);

  // Web Audio fallback refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const melodyTimerRef = useRef<number | null>(null);

  const clearFade = () => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const stopFallbackMelody = () => {
    if (melodyTimerRef.current !== null) {
      window.clearInterval(melodyTimerRef.current);
      melodyTimerRef.current = null;
    }
    const ctx = audioCtxRef.current;
    const gain = masterGainRef.current;
    if (ctx && gain) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0.0001, now + 0.8);
    }
  };

  const startFallbackMelody = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.linearRampToValueAtTime(0.14, now + 1.4);

    // Gentle romantic midnight chord progression (Cmaj9 -> Am9 -> Fmaj7 -> G6)
    const notes = [
      523.25, 659.25, 783.99, 987.77, // C5 E5 G5 B5
      440.0, 523.25, 659.25, 783.99,  // A4 C5 E5 G5
      349.23, 440.0, 523.25, 659.25,  // F4 A4 C5 E5
      392.0, 493.88, 587.33, 659.25,  // G4 B4 D5 E5
    ];
    let step = 0;

    const playNote = () => {
      if (!audioCtxRef.current || !masterGainRef.current) return;
      const c = audioCtxRef.current;
      const t = c.currentTime;
      const osc = c.createOscillator();
      const noteGain = c.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], t);
      step += 1;

      noteGain.gain.setValueAtTime(0.0001, t);
      noteGain.gain.linearRampToValueAtTime(0.28, t + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);

      osc.connect(noteGain);
      noteGain.connect(masterGainRef.current);

      osc.start(t);
      osc.stop(t + 2.5);
    };

    if (melodyTimerRef.current !== null) {
      window.clearInterval(melodyTimerRef.current);
    }
    playNote();
    melodyTimerRef.current = window.setInterval(playNote, 950);
  };

  useEffect(() => {
    const audio = new Audio(siteContent.music.audioSrc);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = 'metadata';

    const handleError = () => {
      setUsingFallback(true);
    };

    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    return () => {
      clearFade();
      stopFallbackMelody();
      audio.removeEventListener('error', handleError);
      audio.pause();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    clearFade();

    if (isPlaying) {
      if (usingFallback || !audio) {
        startFallbackMelody();
        return;
      }

      audio
        .play()
        .then(() => {
          fadeTimerRef.current = window.setInterval(() => {
            if (!audio) return;
            const next = Math.min(0.45, audio.volume + 0.03);
            audio.volume = next;
            if (next >= 0.45) clearFade();
          }, 70);
        })
        .catch(() => {
          setUsingFallback(true);
          startFallbackMelody();
        });
    } else {
      stopFallbackMelody();
      if (audio && !audio.paused) {
        fadeTimerRef.current = window.setInterval(() => {
          if (!audio) return;
          const next = Math.max(0, audio.volume - 0.04);
          audio.volume = next;
          if (next <= 0.01) {
            audio.volume = 0;
            audio.pause();
            clearFade();
          }
        }, 60);
      }
    }
  }, [isPlaying, usingFallback]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="fixed top-4 right-4 z-50 sm:top-6 sm:right-6"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? siteContent.music.pauseLabel : siteContent.music.playLabel}
        aria-pressed={isPlaying}
        className="midnight-glass group flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-medium text-[#f8f5ff] transition-all duration-300 hover:border-[#f472b6]/45 hover:shadow-[0_0_24px_rgba(244,114,182,0.25)] active:scale-95 sm:px-4 sm:py-2.5 sm:text-sm"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#f472b6]/30 to-[#a78bfa]/30 text-[#f9a8d4]">
          {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          <AnimatePresence>
            {isPlaying && (
              <motion.span
                initial={{ scale: 0.8, opacity: 0.6 }}
                animate={{ scale: 1.5, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-[#f472b6]/60"
              />
            )}
          </AnimatePresence>
        </span>

        <span className="hidden items-center gap-1.5 sm:flex">
          <Music className="h-3.5 w-3.5 text-[#f5d08a]" />
          <span>{isPlaying ? siteContent.music.trackTitle : siteContent.music.playLabel}</span>
        </span>
        <span className="sm:hidden">{isPlaying ? 'Playing' : 'Music'}</span>
      </button>
    </motion.div>
  );
}
