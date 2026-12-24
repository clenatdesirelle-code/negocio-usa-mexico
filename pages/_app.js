import Script from 'next/script';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../css/main.css';
import '../css/home.css';
import '../css/portals.css';
import '../css/about.css';
import '../css/demo.css';
import '../css/luxury.css';
import '../css/updates.css';
import '../css/global-network.css';

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const { pathname } = router;
  const english = pathname === '/en' || pathname.startsWith('/en/');
  return (
    <>
      <Header english={english} pathname={pathname} />
      <Component {...pageProps} />
      <Footer english={english} />
      {(pathname === '/en/about-us' || pathname === '/es/nosotros') &&
        <a className="pricing-float" href={english ? '/en/pricing' : '/es/precios'}>{english ? 'View pricing' : 'Ver precios'}</a>}
      <Script src="/js/main.js" strategy="afterInteractive" />
      <Script src="/js/assistant.js" strategy="afterInteractive" />
      <Script src="/js/motion.js" strategy="afterInteractive" />
      {(pathname === '/demo' || pathname === '/en/demo') && <Script src="/js/demo.js" strategy="afterInteractive" />}
    </>
  );
}
