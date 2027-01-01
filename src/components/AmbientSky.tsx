import { useMemo } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function AmbientSky() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 98}%`,
        top: `${(i * 53 + 7) % 96}%`,
        size: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
        delay: `${(i % 7) * 0.65}s`,
        gold: i % 6 === 0,
      })),
    [],
  );

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: `${10 + ((i * 12) % 82)}%`,
        duration: 14 + (i % 4) * 3,
        delay: i * 1.8,
        size: 10 + (i % 3) * 4,
      })),
    [],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        className="absolute inset-0"
      >
        {stars.map((star) => (
          <span
            key={star.id}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
            className={`animate-twinkle absolute rounded-full ${
              star.gold
                ? 'bg-[#f5d08a] shadow-[0_0_8px_rgba(245,208,138,0.85)]'
                : 'bg-[#e9d5ff] shadow-[0_0_6px_rgba(233,213,255,0.7)]'
            }`}
          />
        ))}
      </motion.div>

      {!prefersReducedMotion &&
        floatingHearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '105vh', opacity: 0 }}
            animate={{
              y: '-12vh',
              opacity: [0, 0.28, 0.22, 0],
              x: [0, 14, -10, 6],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: heart.left, fontSize: heart.size }}
            className="absolute text-[#f472b6]/40 select-none"
          >
            ♥
          </motion.div>
        ))}
    </div>
  );
}
