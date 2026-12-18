import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import Stats from '../components/Stats.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

const SKILLS = ['Safe & Secure', '24×7 Support', 'Low Cost', 'Expert Team', 'Cutting-edge Tech', 'ROI Focused'];

export default function About() {
  return (
    <>
      <PageHeader tag="Who We Are" title="About" accent="Us" current="About Us" />
      <section className="py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal from="left">
            <span className="section-tag">Our Story</span>
            <h2 className="mt-3 text-3xl font-extrabold [&_span]:text-link">Quality Work Through <span>Dedication</span></h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-linear-to-r from-brand to-mint" />
            <p className="mt-6 text-muted">Our Company is committed to delivering exceptional Infotech solutions that meet the highest standards of quality, reliability, and performance. This dedication ensures that clients receive tailored solutions that address their specific needs and goals.</p>
            <p className="mt-4 text-muted">NT Infotech Solutions demonstrates its commitment to delivering exceptional solutions that drive business success. We empower businesses to succeed in a digital world — from hardware room to the cloud.</p>
            <h3 className="mt-8 text-xl font-bold text-link">Why Choose Us</h3>
            <ul className="skills-list">{SKILLS.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/services" className="btn btn-solid">View Our Services</Link>
              <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
            </div>
          </Reveal>
          <Reveal from="right">
            <img src="/assets/images/about_us_corporate_1771262844252.png" alt="NT Infotech Solutions Team Meeting" className="w-full rounded-2xl shadow-2xl" />
          </Reveal>
        </div>
      </section>
      <Stats />
      <CtaBanner title="Ready to Work With Us?" text="Let's talk about how we can help your business grow." button="CONTACT US" />
    </>
  );
}
