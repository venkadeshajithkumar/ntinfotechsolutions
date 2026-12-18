import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

export default function CtaBanner({ title, text, button }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-brand-dark to-brand py-16 text-navy">
      <div className="container-x">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold">{title}</h2>
            <p className="mt-2 font-medium opacity-80">{text}</p>
          </div>
          <Link to="/contact" className="btn bg-navy text-white hover:bg-white hover:text-navy">
            {button} <i className="fa-solid fa-arrow-right" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
