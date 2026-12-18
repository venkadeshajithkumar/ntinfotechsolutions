import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopBar from './TopBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollTop from './ScrollTop.jsx';
import ScrollProgress from './ScrollProgress.jsx';
import Snow from './Snow.jsx';
import FestiveBanner from './FestiveBanner.jsx';
import { festiveActive } from '../festive.js';

const TITLES = {
  '404': 'Page not found | NT Infotech Solutions',
  '/': 'NT Infotech Solutions | Expert IT Services & Hardware Support',
  '/about': 'About Us | NT Infotech Solutions - Our Story & Mission',
  '/services': 'Our IT Services | Hardware, Remote & Cloud Support - NT Infotech Solutions',
  '/faq': 'Frequently Asked Questions | IT Support & Services - NT Infotech Solutions',
  '/contact': 'Contact Us | Get a Quote for IT Solutions - NT Infotech Solutions',
};

export default function Layout() {
  const festive = festiveActive();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || TITLES['404'];
    if (hash) {
      // wait a frame so the target page has rendered
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return (
    <>
      <ScrollProgress />
      {festive && <FestiveBanner />}
      <TopBar />
      <Header />
      <main className="overflow-x-clip"><Outlet /></main>
      <Footer />
      <ScrollTop />
      {festive && <Snow />}
    </>
  );
}
