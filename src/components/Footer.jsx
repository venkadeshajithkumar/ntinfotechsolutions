import { Link } from 'react-router-dom';
import { LOGO } from '../data.js';
import { festiveActive } from '../festive.js';

const linkCls = 'text-white/65 hover:text-mint';

export default function Footer() {
  return (
    <footer className="bg-navy pt-16 text-sm text-white/65">
      <div className="container-x">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src={LOGO} alt="NT Infotech Logo" className="mb-4 h-20 w-20 rounded-full" />
            <p>We deliver comprehensive IT solutions tailored to your business needs. From robust infrastructure to custom software, our expert team is dedicated to your success.</p>
          </div>
          <div>
            <h4 className="mb-4 text-base font-bold text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link className={linkCls} to="/about">About Us</Link></li>
              <li><Link className={linkCls} to="/services">Our Services</Link></li>
              <li><Link className={linkCls} to="/faq">FAQ</Link></li>
              <li><Link className={linkCls} to="/contact">Contact Us</Link></li>
              <li><a className={linkCls} href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-base font-bold text-white">Address</h4>
            <p>NT Infotech Solutions<br />Coimbatore, Tamil Nadu, India</p>
          </div>
          <div>
            <h4 className="mb-4 text-base font-bold text-white">Contacts</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <i className="fa-solid fa-phone mt-1 text-brand" />
                <div>
                  <strong className="text-white">Phone</strong><br />
                  <a className={linkCls} href="tel:+919688783440">+91 9688783440</a>
                </div>
              </li>
              <li className="flex gap-3">
                <i className="fa-solid fa-envelope mt-1 text-brand" />
                <div>
                  <strong className="text-white">Email</strong><br />
                  <a className={linkCls} href="mailto:admin@ntinfotechsolutions.com">admin@ntinfotechsolutions.com</a><br />
                  <a className={linkCls} href="mailto:info@ntinfotechsolutions.com">info@ntinfotechsolutions.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 sm:flex-row">
          <p>&copy; 2026 NT Infotech Solutions. All Rights Reserved.{festiveActive() && <span className="ml-2 text-mint"><i className="fa-solid fa-snowflake" aria-hidden="true" /> Season's greetings</span>}</p>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook" className="hover:text-mint"><i className="fa-brands fa-facebook-f" /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-mint"><i className="fa-brands fa-linkedin-in" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-mint"><i className="fa-brands fa-instagram" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
