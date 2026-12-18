/** Santa hat that sits on the top-left of a round logo. */
export default function SantaHat({ className = '' }) {
  return (
    <svg viewBox="0 0 48 40" className={`pointer-events-none absolute -left-2.5 -top-3.5 z-10 w-[62%] -rotate-[18deg] drop-shadow ${className}`} aria-hidden="true">
      <path d="M6 31C9 9 22 3 36 5c-3 9 2 18 8 26z" fill="#dc2626" />
      <path d="M8 29c2-12 11-20 25-22" stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
      <rect x="3" y="28" width="43" height="9" rx="4.5" fill="#fff" />
      <circle cx="37" cy="6" r="5" fill="#fff" />
    </svg>
  );
}
