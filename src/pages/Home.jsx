import { Link } from 'react-router-dom';
import { useScrollProgress } from '../hooks.js';
import Hero from '../components/Hero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import Clients from '../components/Clients.jsx';
import { FEATURES, HOME_SERVICES, MINI_CARDS, QUICK_CARDS, STEPS } from '../data.js';

export default function Home() {
  const processRef = useScrollProgress();
  return (
    <>
      <Hero />

      {/* Quick cards */}
      <div className="container-x relative z-10 -mt-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_CARDS.map((c, i) => (
            <Reveal key={c.title} from="tilt" delay={i * 0.1} className="glass-card p-6 hover:-translate-y-1">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand/15 text-xl text-brand"><i className={`fa-solid ${c.icon}`} /></div>
              <h3 className="text-lg font-bold">{c.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Why choose us */}
      <section className="py-24">
        <div className="container-x">
          <SectionTitle tag="Why Us" subtitle="We combine cutting-edge technology with genuine expertise to deliver results that matter for your business.">
            Why <span>Choose Us</span>
          </SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} from="tilt" delay={i * 0.1} className="glass-card p-7 text-center hover:-translate-y-1.5">
                <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-brand to-mint text-2xl text-navy"><i className={`fa-solid ${f.icon}`} /></div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy py-24 text-white">
        <div className="container-x">
          <SectionTitle tag="Our Process" dark subtitle="Easy and effective — from first contact to complete resolution.">
            How We <span>Work</span>
          </SectionTitle>
          <div ref={processRef} className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute inset-x-0 -top-5 hidden h-px bg-white/10 lg:block" aria-hidden="true">
              <div className="h-full origin-left bg-linear-to-r from-brand to-mint" style={{ transform: 'scaleX(var(--p, 0))' }} />
            </div>
            {STEPS.map((s, i) => (
              <Reveal key={s.n} from="tilt" delay={i * 0.1} className="rounded-2xl border border-white/10 bg-white/4 p-7">
                <div className="font-mono text-4xl font-medium text-mint">{s.n}</div>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-white/60">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-soft py-24" id="services">
        <div className="container-x">
          <SectionTitle tag="What We Do" subtitle="A full range of IT, hardware, and consulting services delivered by a specialized team.">
            Our <span>Services</span>
          </SectionTitle>
          <div className="grid gap-7 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((s, i) => <ServiceCard key={s.id} s={s} delay={(i % 3) * 0.1} />)}
          </div>
        </div>
      </section>

      <Clients />

      {/* About teaser */}
      <section className="py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal from="left">
            <span className="section-tag">Who We Are</span>
            <h2 className="mt-3 text-3xl font-extrabold [&_span]:text-link">Quality Work Through <span>Dedication</span></h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-linear-to-r from-brand to-mint" />
            <p className="mt-6 text-muted">Our Company is committed to delivering exceptional Infotech solutions that meet the highest standards of quality, reliability, and performance.</p>
            <p className="mt-4 text-muted">NT Infotech Solutions empowers businesses to succeed in a digital world — from hardware room to the cloud. Technology is nothing without the people who use it; we put <strong className="text-ink">people at the heart</strong> of every solution.</p>
            <Link to="/about" className="btn btn-solid mt-8">Learn More About Us <i className="fa-solid fa-arrow-right" /></Link>
          </Reveal>
          <Reveal from="right" className="grid gap-4 sm:grid-cols-2">
            {MINI_CARDS.map((m) => (
              <div key={m.title} className="glass-card flex gap-4 p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand"><i className={`fa-solid ${m.icon}`} /></div>
                <div>
                  <h4 className="font-bold">{m.title}</h4>
                  <p className="mt-1 text-sm text-muted">{m.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBanner title="Request a Free Consultation" text="Get expert answers from the people who know IT best." button="CONTACT US" />
    </>
  );
}
