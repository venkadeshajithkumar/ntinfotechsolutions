import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';
import { CLIENTS } from '../data.js';

export default function Clients() {
  return (
    <section className="py-24">
      <div className="container-x">
        <SectionTitle subtitle="Organisations across industry, healthcare and education that trust NT Infotech Solutions with their IT.">
          Happy <span>Clients</span>
        </SectionTitle>
        <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-5 lg:grid-cols-4">
          {CLIENTS.map((c, i) => (
            <Reveal as="li" key={c.name} from="tilt" delay={i * 0.1} className="list-none">
              <figure className="group flex h-full flex-col items-center gap-4 rounded-2xl border border-line bg-card p-5 text-center shadow-[0_14px_40px_-24px_rgba(11,120,168,0.45)] transition duration-300 hover:-translate-y-1.5 hover:border-brand/40">
                <div className="grid h-28 w-full place-items-center rounded-xl bg-white p-3">
                  <img src={c.img} alt={`${c.name} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
                </div>
                <figcaption className="text-sm font-bold">{c.name}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
