import { useEffect, useRef } from 'react';

/**
 * Moves one element on scroll by writing its transform directly (compositor-only),
 * instead of changing a CSS variable on <html>, which re-styles the whole page every frame.
 */
export default function Parallax({ speed = 0.1, fade = 0, tilt = null, className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(scrollY, 1200);
      let t = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
      if (tilt && innerWidth >= 1024) {
        const k = Math.max(0, 1 - y / 450); // full tilt at top, flat after ~450px of scroll
        t = `perspective(1400px) ${t} rotateY(${(tilt.y * k).toFixed(2)}deg) rotateX(${(tilt.x * k).toFixed(2)}deg)`;
      }
      el.style.transform = t;
      if (fade) el.style.opacity = String(Math.max(0, 1 - y / fade));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [speed, fade, tilt?.x, tilt?.y]);
  return <div ref={ref} className={`will-change-transform ${className}`} {...rest}>{children}</div>;
}
