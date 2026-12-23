const corridors = [
  ['mexico-to-usa', 'México ↔ EE.UU.', 'Mexico ↔ US'],
  ['uk-venture', 'Reino Unido + Venture', 'UK + Venture'],
  ['middle-east', 'Medio Oriente', 'Middle East'],
  ['usa-to-mexico', 'EE.UU. ↔ México', 'US ↔ Mexico']
];

export default function CorridorMarquee({ english }) {
  const root = english ? '/en' : '/es';
  return (
    <nav className="corridor-marquee" aria-label={english ? 'Explore business corridors' : 'Explora corredores de negocio'}>
      <div className="corridor-marquee__track">
        <div className="corridor-marquee__group">
          {corridors.map(([slug, es, en]) => (
            <a href={`${root}/${slug}`} key={slug}>
              <span aria-hidden="true">✦</span>{english ? en : es}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
