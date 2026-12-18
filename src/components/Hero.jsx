import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ParticleCanvas from './ParticleCanvas.jsx';
import TypedText from './TypedText.jsx';
import Parallax from './Parallax.jsx';
import FestiveLights from './FestiveLights.jsx';
import { festiveActive } from '../festive.js';

const TRUST = [
  { icon: 'fa-shield-halved', label: 'Safe & Secure' },
  { icon: 'fa-headset', label: '24×7 Support' },
  { icon: 'fa-bolt', label: 'Fast Response' },
  { icon: 'fa-indian-rupee-sign', label: 'Low Cost' },
];

const pad = (n) => String(n).padStart(2, '0');

/** Sample support-desk panel: shows what a request looks like moving through the shop. */
function SupportDesk() {
  const [sec, setSec] = useState(42);
  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const rows = [
    { icon: 'fa-laptop-medical', title: 'Laptop repair', meta: 'Ticket 4821 · screen + battery', state: 'Bench diagnostics', tone: 'text-link' },
    { icon: 'fa-satellite-dish', title: 'Remote session', meta: 'Accounts PC · Branch 2', state: `Connected ${pad(Math.floor(sec / 60))}:${pad(sec % 60)}`, tone: 'text-accent' },
    { icon: 'fa-server', title: 'Server rack A2', meta: 'Backup finished 02:00', state: 'Monitoring 24×7', tone: 'text-accent' },
    { icon: 'fa-shield-halved', title: 'Firewall policy', meta: 'Branch office VPN', state: 'Applied', tone: 'text-accent' },
  ];

  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-brand/20 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-sky-900/15 dark:bg-navy-2 dark:shadow-black/50">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          </div>
          <span className="font-mono text-xs text-muted">support desk · sample view</span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-accent">
            <span className="h-2 w-2 rounded-full bg-accent [animation:pulse-ring_1.6s_ease-out_infinite]" /> live
          </span>
        </div>

        <ul className="divide-y divide-line">
          {rows.map((r) => (
            <li key={r.title} className="flex items-center gap-4 px-4 py-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/12 text-link">
                <i className={`fa-solid ${r.icon}`} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold">{r.title}</p>
                <p className="truncate font-mono text-xs text-muted">{r.meta}</p>
              </div>
              <span className={`shrink-0 font-mono text-xs tabular-nums ${r.tone}`}>{r.state}</span>
            </li>
          ))}
        </ul>

        <div className="border-t border-line px-4 py-4">
          <div className="mb-2 flex justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
            <span>Ticket 4821</span><span>Step 3 of 4 · Fast fix</span>
          </div>
          <div className="relative h-1.5 overflow-hidden rounded-full bg-ink/10">
            <div className="h-full rounded-full bg-linear-to-r from-brand to-mint [animation:fill_1.8s_ease-out_both]" style={{ width: '75%' }} />
            <div className="absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-white/60 to-transparent [animation:scan_2.6s_linear_infinite]" />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-xs shadow-xl [animation:drift_6s_ease-in-out_infinite] sm:-left-8">
        <i className="fa-solid fa-clock text-accent" />
        <span className="text-muted">First response <strong className="text-ink">within the hour</strong></span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-linear-to-b from-hero-a to-hero-b pb-28 pt-16 lg:pb-36 lg:pt-24">
      <Parallax speed={0.25} className="absolute -inset-y-16 inset-x-0 -z-20" aria-hidden="true">
        <div
          className="h-full w-full bg-cover bg-center opacity-[0.07] dark:opacity-25"
          style={{ backgroundImage: "url('/assets/images/home_hero_corporate_1771323977891.png')" }}
        />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-bg/40 to-bg/0 dark:from-navy/70 dark:via-navy/85 dark:to-navy" aria-hidden="true" />
      {/* blueprint grid */}
      <Parallax speed={0.12} className="absolute inset-0 -z-10" aria-hidden="true">
      <div
        className="h-full w-full text-ink opacity-[0.06] dark:text-white dark:opacity-[0.07] [mask-image:radial-gradient(ellipse_at_30%_40%,#000,transparent_70%)]"
        style={{ backgroundImage: 'linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px)', backgroundSize: '48px 48px' }}
      />
      </Parallax>
      <ParticleCanvas className="-z-10 opacity-50 dark:opacity-100" />
      {festiveActive() && <FestiveLights />}

      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <Parallax speed={0.14} fade={800}>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/70 px-4 py-1.5 font-mono text-xs text-muted backdrop-blur dark:bg-white/5 dark:text-white/80">
            <span className="h-2 w-2 rounded-full bg-accent [animation:pulse-ring_1.6s_ease-out_infinite]" />
            Trusted by 2500+ clients across India
          </div>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Your Success is Our{' '}
            <span className="relative whitespace-nowrap bg-linear-to-r from-link to-accent bg-clip-text text-transparent">
              Top Priority
              <svg className="absolute -bottom-2 left-0 w-full text-accent" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8c60-6 140-8 296-2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-7 min-h-[2lh] font-mono text-lg text-muted sm:min-h-[1lh] sm:text-xl">
            <span className="mr-2 text-accent">&gt;</span>
            <TypedText />
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/services" className="btn btn-primary !px-7 !py-3.5">
              <i className="fa-solid fa-rocket" /> Explore Services
            </Link>
            <Link to="/contact" className="btn btn-ghost !px-7 !py-3.5">
              <i className="fa-solid fa-phone-volume" /> Request Callback
            </Link>
          </div>

          <ul className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 text-sm text-muted sm:grid-cols-4">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-center gap-2">
                <i className={`fa-solid ${t.icon} text-accent`} /> {t.label}
              </li>
            ))}
          </ul>
        </Parallax>

        <Parallax speed={-0.07} tilt={{ x: 5, y: -12 }}>
          <SupportDesk />
        </Parallax>
      </div>
    </section>
  );
}
