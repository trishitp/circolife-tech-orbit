import { useEffect, useRef } from 'react';
import type { ThemePalette } from '../themes';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
}

function generateStars(count: number, width: number, height: number, layer: number): Star[] {
  const stars: Star[] = [];
  const colors = ['#ffffff', '#ffffff', '#dfeaff', '#f1e2ff', '#e8d6ff', '#cfe0ff'];

  for (let i = 0; i < count; i++) {
    const seed = (i * 7919 + layer * 104729) % 10000;
    stars.push({
      x: ((seed * 37) % 10000) / 10000 * width,
      y: ((seed * 53) % 10000) / 10000 * height,
      radius: layer === 0 ? 0.4 + (seed % 3) * 0.25 : layer === 1 ? 0.7 + (seed % 4) * 0.35 : 1.2 + (seed % 5) * 0.5,
      opacity: 0.25 + (seed % 70) / 100,
      twinkleSpeed: 0.4 + (seed % 60) / 40,
      twinkleOffset: (seed % 100) / 10,
      color: colors[seed % colors.length],
    });
  }
  return stars;
}

function StarCanvas({
  count,
  layer,
  drift,
}: {
  count: number;
  layer: number;
  drift: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      starsRef.current = generateStars(count, w, h, layer);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const star of starsRef.current) {
        const twinkle =
          0.55 +
          0.45 *
            Math.sin(time * 0.001 * star.twinkleSpeed + star.twinkleOffset);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.opacity * twinkle;
        ctx.fill();

        if (star.radius > 1.4 && layer === 2) {
          ctx.globalAlpha = star.opacity * twinkle * 0.35;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = star.color;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      frameRef.current = requestAnimationFrame(draw);
    };

    frameRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, [count, layer]);

  return (
    <canvas
      ref={canvasRef}
      className="space-star-canvas"
      style={{
        position: 'absolute',
        inset: 0,
        animation: drift,
        opacity: layer === 0 ? 0.7 : layer === 1 ? 0.9 : 1,
      }}
    />
  );
}

export default function StarsBackground({ theme }: { theme: ThemePalette }) {
  if (theme.starsDisplay === 'none') return null;

  return (
    <div
      aria-hidden="true"
      className="space-background"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 140% 100% at 50% 0%, #0d0820 0%, #070410 45%, #030208 100%)',
      }}
    >
      {/* Deep void vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 70% at 50% 45%, transparent 30%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* Milky way band */}
      <div
        className="space-milky-way"
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-30%',
          width: '160%',
          height: '70%',
          transform: 'rotate(-18deg)',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(120,80,180,0.04) 15%, rgba(180,120,220,0.12) 35%, rgba(140,160,255,0.14) 50%, rgba(161,73,150,0.10) 65%, rgba(100,60,160,0.06) 80%, transparent 100%)',
          filter: 'blur(40px)',
          animation: 'milkyWayDrift 60s ease-in-out infinite',
        }}
      />

      {/* Galaxy core glow */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: '50%',
          width: 'min(90vw, 700px)',
          height: 'min(50vw, 400px)',
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse at center, rgba(161,73,150,0.22) 0%, rgba(100,60,180,0.12) 35%, rgba(46,80,200,0.06) 55%, transparent 75%)',
          filter: 'blur(30px)',
          animation: 'galaxyPulse 12s ease-in-out infinite',
        }}
      />

      {/* Spiral arm hints */}
      <div
        className="space-spiral"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '140vmax',
          height: '140vmax',
          transform: 'translate(-50%, -50%)',
          background: `
            conic-gradient(
              from 210deg at 50% 50%,
              transparent 0deg,
              rgba(161,73,150,0.07) 30deg,
              transparent 60deg,
              rgba(56,100,200,0.06) 120deg,
              transparent 160deg,
              rgba(180,109,171,0.05) 220deg,
              transparent 260deg,
              rgba(86,72,170,0.06) 310deg,
              transparent 360deg
            )
          `,
          filter: 'blur(50px)',
          animation: 'galaxySpin 240s linear infinite',
          opacity: 0.85,
        }}
      />

      {/* Nebula clouds */}
      <div
        style={{
          position: 'absolute',
          inset: '-15%',
          background: `
            radial-gradient(ellipse 55% 50% at 12% 18%, rgba(155,86,190,0.45), transparent 68%),
            radial-gradient(ellipse 50% 48% at 88% 82%, rgba(56,100,200,0.38), transparent 70%),
            radial-gradient(ellipse 42% 40% at 78% 15%, rgba(161,73,150,0.32), transparent 68%),
            radial-gradient(ellipse 40% 38% at 8% 78%, rgba(86,72,170,0.35), transparent 70%),
            radial-gradient(ellipse 35% 30% at 55% 88%, rgba(46,143,230,0.18), transparent 65%),
            radial-gradient(ellipse 30% 28% at 92% 42%, rgba(180,109,171,0.22), transparent 62%)
          `,
          filter: 'blur(8px)',
          animation: 'nebuladrift 32s ease-in-out infinite',
        }}
      />

      {/* Dust cloud layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 25% 20% at 35% 55%, rgba(255,255,255,0.03), transparent),
            radial-gradient(ellipse 20% 18% at 65% 35%, rgba(200,180,255,0.04), transparent),
            radial-gradient(ellipse 30% 22% at 50% 70%, rgba(100,140,255,0.03), transparent)
          `,
          animation: 'nebuladrift 45s ease-in-out infinite reverse',
        }}
      />

      {/* Canvas star layers — parallax depth */}
      <StarCanvas count={280} layer={0} drift="starDriftSlow 120s linear infinite" />
      <StarCanvas count={160} layer={1} drift="starDriftMid 80s linear infinite" />
      <StarCanvas count={60} layer={2} drift="starDriftFast 50s linear infinite" />

      {/* Distant star clusters */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(1.5px 1.5px at 8% 12%, rgba(255,255,255,0.9), transparent),
            radial-gradient(1px 1px at 9% 14%, rgba(255,255,255,0.7), transparent),
            radial-gradient(1.5px 1.5px at 7% 15%, rgba(223,234,255,0.8), transparent),
            radial-gradient(2px 2px at 10% 11%, rgba(255,255,255,0.85), transparent),
            radial-gradient(1px 1px at 85% 78%, rgba(255,255,255,0.8), transparent),
            radial-gradient(1.5px 1.5px at 87% 80%, rgba(241,226,255,0.75), transparent),
            radial-gradient(1px 1px at 84% 81%, rgba(255,255,255,0.7), transparent),
            radial-gradient(2px 2px at 86% 77%, rgba(255,255,255,0.9), transparent),
            radial-gradient(1.5px 1.5px at 72% 8%, rgba(255,255,255,0.85), transparent),
            radial-gradient(1px 1px at 74% 10%, rgba(207,224,255,0.7), transparent),
            radial-gradient(1.5px 1.5px at 22% 88%, rgba(255,255,255,0.8), transparent),
            radial-gradient(1px 1px at 24% 86%, rgba(255,255,255,0.65), transparent)
          `,
          animation: 'twinkle 8s ease-in-out infinite',
        }}
      />

      {/* Subtle cosmic noise texture */}
      <div
        className="space-noise"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.04,
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
}
