import { useEffect, useRef, useState } from 'react';

/** Falling snow overlay with a small on/off button (choice is remembered). */
export default function Snow() {
  const canvas = useRef(null);
  const [on, setOn] = useState(() => localStorage.getItem('snow') !== 'off');
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!on || reduce) return;
    const el = canvas.current;
    const ctx = el.getContext('2d');
    let flakes = [];
    let raf = 0;
    const size = () => {
      el.width = innerWidth;
      el.height = innerHeight;
      const n = innerWidth < 640 ? 35 : 70;
      flakes = Array.from({ length: n }, () => make(true));
    };
    const make = (anywhere) => ({
      x: Math.random() * innerWidth,
      y: anywhere ? Math.random() * innerHeight : -10,
      r: Math.random() * 2.6 + 0.8,
      v: Math.random() * 0.9 + 0.4,
      s: Math.random() * Math.PI * 2,
      o: Math.random() * 0.5 + 0.4,
    });
    const frame = () => {
      ctx.clearRect(0, 0, el.width, el.height);
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      for (const f of flakes) {
        f.y += f.v;
        f.s += 0.01;
        f.x += Math.sin(f.s) * 0.5;
        if (f.y > el.height + 10) Object.assign(f, make(false));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = light ? `rgba(96,165,220,${f.o})` : `rgba(255,255,255,${f.o})`;
        ctx.shadowColor = light ? 'rgba(14,116,184,0.35)' : 'rgba(90,150,200,0.55)';
        ctx.shadowBlur = 4;
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    size();
    raf = requestAnimationFrame(frame);
    addEventListener('resize', size, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [on, reduce]);

  const toggle = () => {
    const next = !on;
    setOn(next);
    localStorage.setItem('snow', next ? 'on' : 'off');
  };

  return (
    <>
      {on && !reduce && <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-[55]" aria-hidden="true" />}
      <button
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? 'Turn snow off' : 'Turn snow on'}
        title={on ? 'Turn snow off' : 'Turn snow on'}
        className={`fixed bottom-6 left-6 z-40 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-card text-lg shadow-lg transition hover:border-brand ${on ? 'text-link' : 'text-muted'}`}
      >
        <i className="fa-regular fa-snowflake" />
      </button>
    </>
  );
}
