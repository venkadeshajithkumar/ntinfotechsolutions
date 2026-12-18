import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { SERVICE_DETAILS } from '../data.js';

export default function Services() {
  return (
    <>
      <PageHeader tag="What We Offer" title="Our" accent="Services" current="Services" />
      <section className="bg-soft py-20">
        <div className="container-x">
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted">We offer a comprehensive suite of IT services designed to empower your business — from infrastructure to custom software.</p>
          <div className="space-y-8">
            {SERVICE_DETAILS.map((s, i) => (
              <Reveal key={s.id} id={s.id} from={i % 2 ? 'right' : 'left'} className="glass-card scroll-mt-28 grid items-center gap-8 p-6 md:grid-cols-2 md:p-8">
                <div className={i % 2 ? 'md:order-2' : ''}>
                  <img src={s.img} alt={s.alt} className="w-full rounded-xl" loading="lazy" />
                </div>
                <div>
                  <span className="section-tag">{s.tag}</span>
                  <h3 className="mt-3 flex items-center gap-3 text-2xl font-bold"><i className={`fa-solid ${s.icon} text-brand`} />{s.title}</h3>
                  <p className="mt-3 text-muted">{s.text}</p>
                  <ul className="skills-list">{s.skills.map((k) => <li key={k}>{k}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner title="Need a Custom IT Solution?" text="Tell us your challenge — we'll build the perfect solution." button="GET A FREE QUOTE" />
    </>
  );
}
