import { useEffect, useRef, useState } from 'react';
import { STATS } from '../data.js';

function Counter({ target, suffix, run }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / 2200, 1);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return <>{val}{suffix}</>;
}

export default function Stats() {
  const ref = useRef(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRun(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className="bg-navy py-16 text-white">
      <div className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label}>
            <h3 className="font-display text-4xl font-extrabold text-brand tabular-nums sm:text-5xl">
              <Counter target={s.target} suffix={s.suffix} run={run} />
            </h3>
            <p className="mt-1 text-white/65">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
