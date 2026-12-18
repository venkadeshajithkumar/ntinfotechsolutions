import { Link } from 'react-router-dom';

export default function PageHeader({ tag, title, accent, current }) {
  return (
    <div className="relative overflow-hidden bg-linear-to-b from-hero-a to-hero-b py-20 text-center">
      <div
        className="absolute inset-0 opacity-[0.06] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)] dark:opacity-[0.07]"
        style={{ backgroundImage: 'linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px)', backgroundSize: '44px 44px' }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-mint/20 blur-3xl dark:bg-mint/10" />
      <div className="container-x relative">
        <span className="section-tag">{tag}</span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title} <span className="text-link">{accent}</span>
        </h1>
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
          <Link to="/" className="hover:text-link">Home</Link>
          <span>/</span>
          <span>{current}</span>
        </div>
      </div>
    </div>
  );
}
