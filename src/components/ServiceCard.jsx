import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

/** Service card with the original mouse-tilt effect. */
export default function ServiceCard({ s, delay }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const cx = r.width / 2, cy = r.height / 2;
    const rx = ((e.clientY - r.top - cy) / cy) * -6;
    const ry = ((e.clientX - r.left - cx) / cx) * 6;
    el.style.transform = `translateY(-8px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    el.style.transition = 'transform 0.1s ease';
  };
  const onLeave = () => {
    ref.current.style.transform = '';
    ref.current.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
  };
  return (
    <Reveal from="tilt" delay={delay}>
      <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="glass-card overflow-hidden [transform-style:preserve-3d]">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img src={s.img} alt={s.alt} className="h-full w-full object-cover" loading="lazy" />
          <span className="absolute left-4 top-4 rounded-full bg-navy/80 px-3 py-1 font-mono text-xs text-mint backdrop-blur">{s.badge}</span>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold">{s.title}</h3>
          <p className="mt-2 text-muted">{s.text}</p>
          <Link to={`/services#${s.id}`} className="btn btn-outline mt-5 !py-2">
            Read More <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
