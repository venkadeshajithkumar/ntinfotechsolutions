import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { FAQS } from '../data.js';

const a = 'font-semibold text-link';

function Answer({ text }) {
  if (text !== 'CONTACT_RICH') return <p>{text}</p>;
  return (
    <p>
      Getting started is easy — simply visit our <Link to="/contact" className={a}>Contact page</Link>, fill in your details and describe your needs, and one of our experts will reach out to you within an hour. You can also call us directly at <a href="tel:+919688783440" className={a}>+91 9688783440</a>.
    </p>
  );
}

function FaqItem({ item, index, open, onToggle }) {
  const body = useRef(null);
  return (
    <Reveal delay={index * 0.1} className="glass-card overflow-hidden">
      <button
        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-display text-lg font-bold"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className={open ? 'text-brand' : ''}>{item.q}</span>
        <span className={`text-2xl text-brand transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      <div ref={body} className="overflow-hidden px-5 text-muted transition-[max-height] duration-300" style={{ maxHeight: open ? body.current?.scrollHeight : 0 }}>
        <div className="pb-5"><Answer text={item.a} /></div>
      </div>
    </Reveal>
  );
}

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(-1); // one open at a time, like the original
  return (
    <>
      <PageHeader tag="Got Questions?" title="Frequently Asked" accent="Questions" current="FAQ" />
      <section className="bg-soft py-20">
        <div className="container-x">
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted">Find answers to the most common questions about our services, support processes, and technology.</p>
          <div className="mx-auto max-w-3xl space-y-4">
            {FAQS.map((f, i) => (
              <FaqItem key={f.q} item={f} index={i} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} />
            ))}
          </div>
          <div className="glass-card mx-auto mt-16 max-w-3xl p-10 text-center">
            <i className="fa-regular fa-circle-question mb-4 block text-5xl text-brand" />
            <h3 className="text-xl font-bold">Still have questions?</h3>
            <p className="mx-auto mb-6 mt-2 max-w-sm text-muted">Our team is always happy to help. Reach out and we'll get back to you promptly.</p>
            <Link to="/contact" className="btn btn-solid">Contact Our Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
