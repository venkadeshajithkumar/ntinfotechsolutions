import { useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light');
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setTheme(next);
  };
  return (
    <button
      id="theme-toggle"
      onClick={toggle}
      aria-label="Toggle Dark Mode"
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-ink transition hover:border-brand hover:text-link"
    >
      <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
    </button>
  );
}
