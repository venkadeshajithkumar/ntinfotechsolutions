export default function TopBar() {
  return (
    <div className="border-b border-line bg-soft text-xs text-muted dark:bg-navy dark:text-white/75">
      <div className="container-x flex items-center justify-between py-2">
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <span><i className="fa-solid fa-phone mr-1.5 text-link" /> +91 9688783440</span>
          <span className="hidden sm:inline"><i className="fa-solid fa-envelope mr-1.5 text-link" /> admin@ntinfotechsolutions.com</span>
        </div>
        <div className="flex gap-3">
          <a href="#" aria-label="Facebook" className="hover:text-link"><i className="fa-brands fa-facebook-f" /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-link"><i className="fa-brands fa-linkedin-in" /></a>
          <a href="#" aria-label="Instagram" className="hover:text-link"><i className="fa-brands fa-instagram" /></a>
        </div>
      </div>
    </div>
  );
}
