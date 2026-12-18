export default function SectionTitle({ tag, children, subtitle, dark = false, left = false, className = '' }) {
  return (
    <div className={`mx-auto mb-12 max-w-2xl ${left ? 'text-left' : 'text-center'} ${className}`}>
      {tag && <span className="section-tag">{tag}</span>}
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? 'text-white [&_span]:text-brand' : '[&_span]:text-link'}`}>{children}</h2>
      <div className={`mt-4 h-1 w-14 rounded-full bg-linear-to-r from-brand to-mint ${left ? '' : 'mx-auto'}`} />
      {subtitle && <p className={`mt-4 ${dark ? 'text-white/60' : 'text-muted'}`}>{subtitle}</p>}
    </div>
  );
}
