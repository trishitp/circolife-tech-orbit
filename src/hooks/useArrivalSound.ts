import { useEffect, useRef } from 'react';

export function useArrivalSound() {
  const playedRef = useRef(false);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const AC = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;

    try {
      ctxRef.current = new AC();
    } catch {
      return;
    }

    const playArrival = () => {
      const ctx = ctxRef.current;
      if (!ctx) return;

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.16, now + 1.8);
      master.gain.linearRampToValueAtTime(0.0001, now + 6.2);
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380, now);
      filter.frequency.exponentialRampToValueAtTime(2000, now + 3.2);
      filter.connect(master);

      [110, 164.81, 220, 329.63].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = i % 2 ? 'sine' : 'triangle';
        o.frequency.value = f;
        o.detune.value = (i - 1.5) * 7;
        const g = ctx.createGain();
        g.gain.value = 0.26 / (i + 1);
        o.connect(g);
        g.connect(filter);
        o.start(now);
        o.stop(now + 6.3);
      });

      [880, 1318.51, 1760, 2217.46].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = f;
        const g = ctx.createGain();
        const t = now + 0.9 + i * 0.42;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.05, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 1.6);
      });
    };

    const fire = () => {
      if (playedRef.current || !ctxRef.current) return;
      ctxRef.current
        .resume()
        .then(() => {
          if (ctxRef.current?.state === 'running' && !playedRef.current) {
            playedRef.current = true;
            playArrival();
            document.removeEventListener('pointerdown', fire);
            document.removeEventListener('keydown', fire);
          }
        })
        .catch(() => {});
    };

    document.addEventListener('pointerdown', fire);
    document.addEventListener('keydown', fire);
    fire();

    return () => {
      document.removeEventListener('pointerdown', fire);
      document.removeEventListener('keydown', fire);
    };
  }, []);
}
