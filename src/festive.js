/**
 * Christmas theme switch.
 * On automatically from Dec 1 to Jan 6. Force with ?festive=1 or ?festive=0 (kept for the
 * browser session so it survives page changes; handy for testing).
 */
export function festiveActive() {
  const q = new URLSearchParams(window.location.search).get('festive');
  if (q === '1' || q === '0') sessionStorage.setItem('festive', q);
  const forced = sessionStorage.getItem('festive');
  if (forced === '1') return true;
  if (forced === '0') return false;
  const d = new Date();
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
}
