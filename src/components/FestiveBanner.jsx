import { useState } from 'react';

export default function FestiveBanner() {
  const [open, setOpen] = useState(() => sessionStorage.getItem('xmas-banner') !== 'closed');
  if (!open) return null;
  const close = () => { sessionStorage.setItem('xmas-banner', 'closed'); setOpen(false); };
  return (
    <div className="relative bg-linear-to-r from-red-700 via-red-600 to-emerald-700 px-10 py-2 text-center text-sm font-semibold text-white">
      <i className="fa-solid fa-tree mr-2" aria-hidden="true" />
      Merry Christmas and a Happy New Year from everyone at NT Infotech Solutions
      <i className="fa-solid fa-star ml-2 text-amber-300" aria-hidden="true" />
      <button onClick={close} aria-label="Close greeting" className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full hover:bg-white/15">
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}
