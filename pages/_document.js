import NextDocument, { Html, Head, Main, NextScript } from 'next/document';

export default function Document({ language, bodyClass }) {
  return (
    <Html lang={language} translate="no" className="notranslate">
      <Head>
        <meta name="google" content="notranslate" />
        <meta name="theme-color" content="#10243a" />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='32' fill='%2310243a'/%3E%3Ctext x='32' y='44' text-anchor='middle' font-family='Georgia' font-size='28' fill='%23c5a36a'%3EC%3C/text%3E%3C/svg%3E" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&display=swap" />
        {bodyClass === 'about-page' && <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" />}
      </Head>
      <body className={bodyClass}><Main /><NextScript /></body>
    </Html>
  );
}

Document.getInitialProps = async (ctx) => {
  const initialProps = await NextDocument.getInitialProps(ctx);
  const slug = ctx.pathname.split('/').pop();
  const portals = {
    'mexico-to-usa': 'mexico-usa',
    'uk-venture': 'uk',
    'middle-east': 'middle-east',
    'usa-to-mexico': 'usa-mexico'
  };
  const bodyClass = portals[slug] ? `portal portal--${portals[slug]}` :
    ['about-us', 'nosotros'].includes(slug) ? 'about-page' : undefined;
  return { ...initialProps, bodyClass, language: ctx.pathname === '/en' || ctx.pathname.startsWith('/en/') ? 'en' : 'es' };
};
