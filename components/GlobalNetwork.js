const sectorIcons = [
  'M12 21V10 M12 14C5 14 4 9 4 5c5 0 8 3 8 7 M12 11c0-5 3-8 8-8 0 5-2 8-8 8',
  'M5 4h14l-2 8a5 5 0 0 1-10 0L5 4ZM12 17v4 M8 21h8',
  'M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8ZM16 9h2a2 2 0 0 1 0 4h-2 M8 4v2 M12 4v2 M4 21h14',
  'M3 21V10l6 3V9l6 4V5h4v16H3ZM7 17h2 M12 17h2 M17 17h1',
  'M3 8h16l-3-3 M19 8l-3 3 M21 16H5l3-3 M5 16l3 3',
  'M3 6h12v10H3z M15 10h4l2 3v3h-6 M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  'M4 9h16v12H4z M3 9l2-5h14l2 5 M9 21v-7h6v7',
  'M3 21h18 M5 21V9l7-5 7 5v12 M9 21v-7h6v7',
  'M7 8h10v10H7z M12 4v4 M9 13h.01 M15 13h.01 M10 16h4 M4 11h3 M17 11h3 M9 18v3 M15 18v3',
  'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18 M12 3c-4 4-4 14 0 18 M12 3c4 4 4 14 0 18'
];

const content = {
  en: {
    title: 'OUR GLOBAL NETWORK',
    subtitle: 'Connecting businesses, expertise and opportunities across borders.',
    intro: [
      'The Corridor Builder operates through an international network of companies, independent professionals, commercial contacts and local operational collaborators.',
      'Our network brings together expertise in international trade, business development, import/export, distribution, technology and market access.',
      'We work with different profiles and organizations depending on the needs of each project, connecting international opportunities with local knowledge and execution capabilities.'
    ],
    members: 'Network members and collaborators',
    activities: 'Activities',
    profiles: [
      { flag: '🇺🇸', location: 'United States', name: 'CAAFRAL LLC', role: 'Founder & Strategic Coordination', status: 'US-registered company / Core initiative', items: ['International business development', 'Cross-border trade and partnerships', 'Market entry and commercial strategy', 'AI-powered procurement intelligence', 'International project structuring'], link: 'https://www.caafral.com/' },
      { flag: '🇦🇪', location: 'Dubai, United Arab Emirates', name: 'MOUJ SOLUTIONS', role: 'International Business / Commercial Network', status: 'Network contact / affiliation; no formal partnership is implied', items: ['Business development', 'International commercial connections', 'Market access', 'Strategic opportunities in the Middle East'] },
      { flag: '🇲🇽', location: 'Mexico', name: 'JORGE', role: 'Local Operations & Business Development Collaborator', status: 'Independent operational collaborator', background: 'Operations and team management; works at Honeywhale. Honeywhale is not a partner, subsidiary or affiliate of The Corridor Builder or CAAFRAL.', items: ['Local business coordination', 'Commercial follow-up', 'Operational team coordination', 'Mexican market development', 'Local partner and supplier connections'] },
      { flag: '◎', location: 'Mexico, United States, Latin America, Europe, Middle East and other international markets', name: 'INTERNATIONAL TRADE NETWORK', role: 'Professional contacts and potential collaborators', status: 'International network; contacts are not necessarily confirmed partners', items: ['Import and export opportunities', 'Supplier and buyer connections', 'International sourcing', 'Distribution opportunities', 'Commercial introductions', 'Cross-border business development'] }
    ],
    sectorsTitle: 'Sectors of activity',
    sectors: ['Agriculture & Commodities', 'Food & Beverage', 'Coffee & Cacao', 'Manufacturing & Industry', 'Import & Export', 'Logistics & Supply Chain', 'Distribution & Retail', 'Construction & Infrastructure', 'Technology, AI & Robotics', 'International Business Development'],
    presence: 'Our international presence',
    mapIntro: 'Explore the different types of connections across our network. The map illustrates geographic reach, not offices or formal partnerships.',
    regions: [
      ['🇺🇸', 'United States', 'Established company location', 'CAAFRAL LLC'],
      ['🇲🇽', 'Mexico', 'Independent collaborator location', 'Local operational collaboration'],
      ['🇦🇪', 'United Arab Emirates', 'Network contact', 'MOUJ SOLUTIONS / Dubai network'],
      ['◎', 'Latin America', 'Commercial network coverage', 'Commercial and sourcing network'],
      ['◎', 'Europe', 'Commercial network coverage', 'Business development and international connections'],
      ['◎', 'Additional international markets', 'Network expansion', 'Network expansion']
    ],
    growing: 'OUR NETWORK IS GROWING',
    growth: 'We are continuously expanding our international network by connecting new companies, independent professionals, local operators, suppliers and commercial partners across different regions.',
    growth2: 'New collaborators and business connections across the world will be introduced as our network develops.',
    question: 'Interested in joining our international network?',
    invitation: 'Let’s explore opportunities together.',
    cta: 'BUILD A CORRIDOR WITH US',
    disclaimer: 'Network participants operate independently unless a formal partnership is expressly stated. Company names and professional affiliations are presented for identification purposes only.'
  },
  es: {
    title: 'NUESTRA RED GLOBAL',
    subtitle: 'Conectamos empresas, experiencia y oportunidades más allá de las fronteras.',
    intro: [
      'The Corridor Builder opera a través de una red internacional de empresas, profesionales independientes, contactos comerciales y colaboradores operativos locales.',
      'Nuestra red reúne experiencia en comercio internacional, desarrollo de negocios, importación y exportación, distribución, tecnología y acceso a mercados.',
      'Trabajamos con distintos perfiles y organizaciones según las necesidades de cada proyecto, conectando oportunidades internacionales con conocimiento local y capacidad de ejecución.'
    ],
    members: 'Miembros de la red y colaboradores',
    activities: 'Actividades',
    profiles: [
      { flag: '🇺🇸', location: 'Estados Unidos', name: 'CAAFRAL LLC', role: 'Fundación y coordinación estratégica', status: 'Empresa registrada en EE. UU. / Iniciativa central', items: ['Desarrollo de negocios internacionales', 'Comercio y alianzas transfronterizas', 'Entrada a mercados y estrategia comercial', 'Inteligencia de compras con IA', 'Estructuración de proyectos internacionales'], link: 'https://www.caafral.com/' },
      { flag: '🇦🇪', location: 'Dubái, Emiratos Árabes Unidos', name: 'MOUJ SOLUTIONS', role: 'Negocios internacionales / Red comercial', status: 'Contacto de la red / afiliación; no implica una alianza formal', items: ['Desarrollo de negocios', 'Conexiones comerciales internacionales', 'Acceso a mercados', 'Oportunidades estratégicas en Medio Oriente'] },
      { flag: '🇲🇽', location: 'México', name: 'JORGE', role: 'Colaborador de operaciones locales y desarrollo de negocios', status: 'Colaborador operativo independiente', background: 'Experiencia en operaciones y gestión de equipos; trabaja en Honeywhale. Honeywhale no es socio, subsidiaria ni empresa afiliada de The Corridor Builder o CAAFRAL.', items: ['Coordinación de negocios locales', 'Seguimiento comercial', 'Coordinación de equipos operativos', 'Desarrollo del mercado mexicano', 'Conexiones con socios y proveedores locales'] },
      { flag: '◎', location: 'México, Estados Unidos, Latinoamérica, Europa, Medio Oriente y otros mercados internacionales', name: 'RED DE COMERCIO INTERNACIONAL', role: 'Contactos profesionales y colaboradores potenciales', status: 'Red internacional; los contactos no son necesariamente socios confirmados', items: ['Oportunidades de importación y exportación', 'Conexiones entre proveedores y compradores', 'Abastecimiento internacional', 'Oportunidades de distribución', 'Presentaciones comerciales', 'Desarrollo de negocios transfronterizos'] }
    ],
    sectorsTitle: 'Sectores de actividad',
    sectors: ['Agricultura y materias primas', 'Alimentos y bebidas', 'Café y cacao', 'Manufactura e industria', 'Importación y exportación', 'Logística y cadena de suministro', 'Distribución y retail', 'Construcción e infraestructura', 'Tecnología, IA y robótica', 'Desarrollo de negocios internacionales'],
    presence: 'Nuestra presencia internacional',
    mapIntro: 'Explora los diferentes tipos de conexiones de nuestra red. El mapa ilustra el alcance geográfico, no oficinas ni alianzas formales.',
    regions: [
      ['🇺🇸', 'Estados Unidos', 'Ubicación de empresa establecida', 'CAAFRAL LLC'],
      ['🇲🇽', 'México', 'Ubicación de colaborador independiente', 'Colaboración operativa local'],
      ['🇦🇪', 'Emiratos Árabes Unidos', 'Contacto de la red', 'MOUJ SOLUTIONS / Red de Dubái'],
      ['◎', 'Latinoamérica', 'Cobertura de red comercial', 'Red comercial y de abastecimiento'],
      ['◎', 'Europa', 'Cobertura de red comercial', 'Desarrollo de negocios y conexiones internacionales'],
      ['◎', 'Otros mercados internacionales', 'Expansión de la red', 'Expansión de la red']
    ],
    growing: 'NUESTRA RED ESTÁ CRECIENDO',
    growth: 'Ampliamos continuamente nuestra red internacional conectando nuevas empresas, profesionales independientes, operadores locales, proveedores y socios comerciales de distintas regiones.',
    growth2: 'Presentaremos nuevos colaboradores y conexiones comerciales en todo el mundo a medida que nuestra red se desarrolle.',
    question: '¿Te interesa unirte a nuestra red internacional?',
    invitation: 'Exploremos oportunidades juntos.',
    cta: 'CONSTRUYE UN CORREDOR CON NOSOTROS',
    disclaimer: 'Los participantes de la red operan de forma independiente salvo que se indique expresamente una alianza formal. Los nombres de empresas y afiliaciones profesionales se presentan solo con fines de identificación.'
  }
};

export default function GlobalNetwork({ english = false }) {
  const t = content[english ? 'en' : 'es'];
  return (
    <section className="global-network" id="global-network" aria-labelledby="global-network-title">
      <div className="global-network__hero"><div className="wrap">
        <p className="global-network__eyebrow">THE CORRIDOR BUILDER / GLOBAL NETWORK</p>
        <h2 id="global-network-title">{t.title}</h2>
        <p className="global-network__subtitle">{t.subtitle}</p>
        <div className="global-network__intro">{t.intro.map(text => <p key={text}>{text}</p>)}</div>
      </div></div>
      <div className="wrap global-network__body">
        <h3>{t.members}</h3>
        <div className="global-network__profiles">
          {t.profiles.map(profile => <article className="global-network__profile" key={profile.name}>
            <p className="global-network__location"><span className="global-network__flag" aria-hidden="true">{profile.flag}</span> {profile.location}</p>
            <h4>{profile.name}</h4><p className="global-network__role">{profile.role}</p>
            <p className="global-network__status">{profile.status}</p>
            {profile.background && <p>{profile.background}</p>}
            <p className="global-network__label">{t.activities}</p>
            <ul>{profile.items.map(item => <li key={item}>{item}</li>)}</ul>
            {profile.link && <a href={profile.link} target="_blank" rel="noopener noreferrer">caafral.com ↗</a>}
          </article>)}
        </div>
        <h3>{t.sectorsTitle}</h3>
        <div className="global-network__sectors">{t.sectors.map((sector, i) => <div key={sector}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={sectorIcons[i]} /></svg><strong>{sector}</strong></div>)}</div>
        <h3>{t.presence}</h3>
        <p className="global-network__map-intro">{t.mapIntro}</p>
        <div className="global-network__map" role="img" aria-label={english ? 'Illustration of worldwide commercial connections' : 'Ilustración de conexiones comerciales mundiales'} />
        <div className="global-network__regions">{t.regions.map(([flag, place, type, detail]) => <details key={place}>
          <summary><span className="global-network__flag" aria-hidden="true">{flag}</span><span>{place}<small>{type}</small></span></summary>
          <p>{detail}</p>
        </details>)}</div>
        <div className="global-network__growth">
          <p className="global-network__eyebrow">THE CORRIDOR BUILDER / NEXT</p>
          <h3>{t.growing}</h3><p>{t.growth}</p><p>{t.growth2}</p>
          <p><strong>{t.question}</strong><br />{t.invitation}</p>
          <a className="global-network__cta" href={english ? '/en/#contact' : '/#contact'}>{t.cta} ↗</a>
        </div>
        <p className="global-network__disclaimer">{t.disclaimer}</p>
      </div>
    </section>
  );
}
