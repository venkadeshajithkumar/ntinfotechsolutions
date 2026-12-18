import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';

const lnk = 'font-semibold text-brand';
const field = 'w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink outline-none transition focus:border-brand';
const SEND = <>Send Message <i className="fa-solid fa-paper-plane" /></>;

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [label, setLabel] = useState(SEND);

  // Same behavior as before: block submit and flag empty required fields; otherwise submit natively.
  const onSubmit = (e) => {
    const bad = {};
    e.currentTarget.querySelectorAll('[required]').forEach((el) => {
      if (!el.value.trim()) bad[el.name] = true;
    });
    if (Object.keys(bad).length) {
      e.preventDefault();
      setErrors(bad);
      setLabel('Please fill all fields!');
      setTimeout(() => setLabel(SEND), 2000);
    }
  };
  const clear = (name) => errors[name] && setErrors(({ [name]: _, ...rest }) => rest);
  const cls = (name) => `${field} ${errors[name] ? 'error-field' : ''}`;

  return (
    <>
      <PageHeader tag="Let's Talk" title="Get In" accent="Touch" current="Contact Us" />
      <section className="bg-soft py-20">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal className="glass-card p-7 text-center">
              <div className="text-3xl">📍</div>
              <h3 className="mt-3 text-lg font-bold">Our Office</h3>
              <p className="mt-1 text-muted">Coimbatore, Tamil Nadu, India</p>
            </Reveal>
            <Reveal delay={0.1} className="glass-card p-7 text-center">
              <div className="text-3xl">📞</div>
              <h3 className="mt-3 text-lg font-bold">Phone</h3>
              <p className="mt-1"><a className={lnk} href="tel:+919688783440">+91 96887 83440</a></p>
            </Reveal>
            <Reveal delay={0.2} className="glass-card p-7 text-center">
              <div className="text-3xl">✉️</div>
              <h3 className="mt-3 text-lg font-bold">Email</h3>
              <p className="mt-1 break-words"><a className={lnk} href="mailto:admin@ntinfotechsolutions.com">admin@ntinfotechsolutions.com</a><br /><a className={lnk} href="mailto:info@ntinfotechsolutions.com">info@ntinfotechsolutions.com</a></p>
            </Reveal>
          </div>

          <Reveal className="glass-card mx-auto mt-12 max-w-3xl p-6 sm:p-10">
            <div className="mb-8 text-center">
              <span className="section-tag">Send a Message</span>
              <h2 className="mt-3 text-3xl font-extrabold [&_span]:text-link">We'd Love to <span>Hear From You</span></h2>
              <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-linear-to-r from-brand to-mint" />
            </div>
            <form className="contact-form-simple grid gap-5" action="#" method="POST" onSubmit={onSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Your Name</label>
                  <input type="text" id="name" name="name" placeholder="Enter your FullName" required className={cls('name')} onInput={() => clear('name')} /></div>
                <div><label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="you@email.com" required className={cls('email')} onInput={() => clear('email')} /></div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder="+91 XXXXX XXXXX" className={field} /></div>
                <div><label htmlFor="service" className="mb-1.5 block text-sm font-semibold">Service Interested In</label>
                  <select id="service" name="service" className={field}>
                    <option value="">Select a Service</option>
                    <option value="hardware">Hardware Support</option>
                    <option value="remote">Remote Support</option>
                    <option value="server">Server Operations</option>
                    <option value="network">Network Operations</option>
                    <option value="fullstack">Full Stack Development</option>
                    <option value="security">Security Operations</option>
                    <option value="other">Other / General Inquiry</option>
                  </select></div>
              </div>
              <div><label htmlFor="subject" className="mb-1.5 block text-sm font-semibold">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="Brief subject of your inquiry" required className={cls('subject')} onInput={() => clear('subject')} /></div>
              <div><label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Your Message</label>
                <textarea id="message" name="message" rows="5" placeholder="Tell us about your project or issue in detail..." required className={cls('message')} onInput={() => clear('message')} /></div>
              <button type="submit" className="btn btn-solid min-w-[200px] justify-self-start">{label}</button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
