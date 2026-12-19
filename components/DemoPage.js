import Head from "next/head";

export default function DemoPage({ english }) {
  return (
    <>
      <Head>
        <title>{english ? "Interactive Demo | THE CORRIDOR BUILDER" : "Demo interactiva | THE CORRIDOR BUILDER"}</title>
        <meta name="description" content={english ? "Explore an illustrative comparison of business coordination." : "Explora una comparación ilustrativa de coordinación de negocios."} />
      </Head>
      <main>
        <section className="demo-section demo-page" id="demo">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow eyebrow-light">{english ? "ONE COORDINATED PATHWAY" : "UNA RUTA COORDINADA"}</p>
              <h1>{english ? "Less time coordinating. More time growing." : "Menos tiempo coordinando. Más tiempo creciendo."}</h1>
              <p>{english ? "Compare a fragmented approach with one coordinated point of contact and a defined scope." : "Compara una gestión fragmentada con un punto de contacto coordinado y un alcance definido."}</p>
            </div>
            <p className="demo-disclaimer">{english ? "Illustrative comparison: time, costs and outcomes depend on the project and are not guaranteed." : "Comparación ilustrativa: los tiempos, costos y resultados dependen del proyecto y no están garantizados."}</p>
            <div className="demo-shell"><aside className="demo-nav" id="demo-nav"></aside><div className="demo-panel" id="demo-panel" aria-live="polite"></div></div>
            <div className="actions"><a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">{english ? "Contact Jorge" : "Hablar con Jorge"}</a></div>
          </div>
        </section>
      </main>
    </>
  );
}
