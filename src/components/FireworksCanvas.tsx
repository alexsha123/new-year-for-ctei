import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FireworksCanvasProps {
  /** Whether continuous ambient fireworks should launch */
  active?: boolean;
  /** Increment this counter to trigger an immediate celebratory burst */
  burstTrigger?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

const COLORS = [
  '#f9a8d4', // soft pink
  '#f472b6', // rose pink
  '#e9d5ff', // lavender
  '#c4b5fd', // soft violet
  '#f5d08a', // warm gold
  '#fff7ed', // starlight white
];

export function FireworksCanvas({
  active = true,
  burstTrigger = 0,
  className = '',
}: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const burstRef = useRef(burstTrigger);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const createBurst = (cx: number, cy: number, count = 44) => {
      const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const secondaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.4 + Math.random() * 3.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          color: i % 3 === 0 ? secondaryColor : baseColor,
          size: 1.4 + Math.random() * 2,
        });
      }
    };

    const launchRocket = () => {
      if (width < 10 || height < 10) return;
      rockets.push({
        x: width * (0.15 + Math.random() * 0.7),
        y: height + 10,
        targetY: height * (0.16 + Math.random() * 0.34),
        vy: -(4.2 + Math.random() * 2.2),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    if (active) {
      launchRocket();
      setTimeout(launchRocket, 450);
    }

    let lastLaunch = performance.now();

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (burstRef.current !== burstTrigger) {
        burstRef.current = burstTrigger;
        if (width > 0 && height > 0) {
          createBurst(width * 0.3, height * 0.32, 48);
          createBurst(width * 0.7, height * 0.28, 48);
          createBurst(width * 0.5, height * 0.22, 56);
        }
      }

      const isMobile = width < 640;
      const launchInterval = isMobile ? 1900 : 1350;

      if (active && now - lastLaunch > launchInterval && rockets.length < 4) {
        launchRocket();
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.992;

        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy > -1.2) {
          createBurst(r.x, r.y, isMobile ? 32 : 46);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032; // soft gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [active, burstTrigger, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
