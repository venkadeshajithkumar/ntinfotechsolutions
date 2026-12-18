const COLORS = ['#ef4444', '#fbbf24', '#22c55e', '#38bdf8', '#f472b6'];

/** String of twinkling lights along the top edge of a section. */
export default function FestiveLights() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="mx-auto flex max-w-[1600px] justify-between px-2 sm:px-6">
        {Array.from({ length: 26 }, (_, i) => {
          const c = COLORS[i % COLORS.length];
          return (
            <span key={i} className="relative block" style={{ marginTop: i % 2 ? 4 : 0 }}>
              <span className="mx-auto block h-3 w-px bg-ink/30" />
              <span
                className="block h-3.5 w-2.5 rounded-b-full rounded-t-sm ring-1 ring-black/10 [animation:twinkle_2.4s_ease-in-out_infinite]"
                style={{ background: c, boxShadow: `0 0 10px 2px ${c}99`, animationDelay: `${(i % 5) * 0.4}s` }}
              />
            </span>
          );
        })}
      </div>
      <div className="absolute inset-x-0 top-0 h-px bg-ink/25" />
    </div>
  );
}
