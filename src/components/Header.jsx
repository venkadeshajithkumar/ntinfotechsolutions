import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LOGO, NAV } from '../data.js';
import ThemeToggle from './ThemeToggle.jsx';
import SantaHat from './SantaHat.jsx';
import { festiveActive } from '../festive.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open; close on outside click.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onDoc = (e) => {
      if (!menuRef.current?.contains(e.target) && !toggleRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, [open]);

  const link = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition hover:text-link ${isActive ? 'text-link' : 'text-ink'}`;

  return (
    <header className={`sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md transition-shadow ${scrolled ? 'shadow-lg shadow-black/10' : ''}`}>
      <nav className="container-x flex items-center justify-between py-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="relative block w-fit">
          <img src={LOGO} alt="NT Infotech Solutions" className={`rounded-full shadow-md ring-1 ring-line transition-all duration-300 ${scrolled ? 'h-11 w-11' : 'h-14 w-14'}`} />
          {festiveActive() && <SantaHat className={scrolled ? 'scale-90' : ''} />}
        </Link>
        <div
          ref={menuRef}
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-line bg-bg p-5 lg:static lg:flex lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={link} onClick={() => setOpen(false)}>{n.label}</NavLink>
          ))}
          <Link to="/contact" className="btn btn-solid mt-2 lg:ml-2 lg:mt-0" onClick={() => setOpen(false)}>Get a Quote</Link>
        </div>
        <div className="flex items-center gap-2 lg:justify-self-end">
          <ThemeToggle />
          <button
            ref={toggleRef}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line lg:hidden"
            aria-label="Toggle navigation"
            onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
          >
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </div>
      </nav>
    </header>
  );
}
