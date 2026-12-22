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
        {[0, 1].map((repeat) => (
          <div className="corridor-marquee__group" aria-hidden={repeat ? 'true' : undefined} key={repeat}>
            {corridors.map(([slug, es, en]) => (
              <a href={`${root}/${slug}`} key={slug} tabIndex={repeat ? -1 : undefined}>
                <span aria-hidden="true">✦</span>{english ? en : es}
              </a>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}
