import { useEffect, useRef } from 'react';

/** Floating particles with proximity lines (ported from the original hero canvas). */
export default function ParticleCanvas({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let raf;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const make = (init) => ({
      x: Math.random() * canvas.width,
      y: init ? Math.random() * canvas.height : canvas.height + 10,
      size: Math.random() * 2.5 + 0.5,
      sx: (Math.random() - 0.5) * 0.4,
      sy: -(Math.random() * 0.8 + 0.2),
      o: Math.random() * 0.6 + 0.2,
      c: Math.random() > 0.5 ? '45, 172, 227' : '0, 245, 212',
    });
    const init = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: 80 }, () => make(true));
    };
    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        if (!reduce) { p.x += p.sx; p.y += p.sy; if (p.y < -10) Object.assign(p, make(false)); }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c}, ${p.o})`;
        ctx.fill();
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(45, 172, 227, ${0.12 * (1 - d / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    init();
    frame();
    window.addEventListener('resize', init, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', init); };
  }, []);
  return <canvas id="particles-canvas" ref={ref} className={`absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
