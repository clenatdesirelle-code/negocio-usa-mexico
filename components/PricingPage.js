import { useEffect, useState } from "react";
import Head from "next/head";

const corridors = [
  { id: "mexico-us", es: "México ↔ EE.UU.", en: "Mexico ↔ US", routeEs: "/es/mexico-to-usa", routeEn: "/en/mexico-to-usa" },
  { id: "uk-venture", es: "Reino Unido + Venture", en: "UK + Venture", routeEs: "/es/uk-venture", routeEn: "/en/uk-venture" },
  { id: "middle-east", es: "Medio Oriente", en: "Middle East", routeEs: "/es/middle-east", routeEn: "/en/middle-east" },
  { id: "us-mexico", es: "EE.UU. ↔ México", en: "US ↔ Mexico", routeEs: "/es/usa-to-mexico", routeEn: "/en/usa-to-mexico" },
];

const offerings = {
  "mexico-us": [
    { es: ["Introducción", "Presentación comercial calificada", "Una introducción relevante y mutuamente acordada según tu objetivo de negocio y perfil objetivo.", "$350", "Paga seguro", "https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02"], en: ["Introduction", "Qualified Business Introduction", "A relevant, mutually agreed introduction based on your business objective and target profile.", "$350", "Pay securely", "https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02"] },
    { es: ["Descubrimiento", "Búsqueda de socios", "Define perfiles objetivo, investiga empresas relevantes en EE.UU. y recibe un informe de hallazgos.", "Desde $1,250", "Solicitar cotización", "mailto:business@caafral.com?subject=B%C3%BAsqueda%20de%20socios%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Discovery", "Partner Discovery", "Define target profiles, research relevant US companies and receive a findings report.", "From $1,250", "Request a quotation", "mailto:business@caafral.com?subject=Partner%20Discovery%20-%20quotation%20request"] },
    { es: ["Investigación", "Investigación y acceso al mercado", "Evalúa contexto de mercado, actores relevantes, consideraciones de entrada y siguientes pasos prácticos.", "Desde $1,500", "Solicitar cotización", "mailto:business@caafral.com?subject=Investigaci%C3%B3n%20y%20acceso%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Research", "Research & Market Access", "Assess market context, relevant players, entry considerations and practical next steps.", "From $1,500", "Request a quotation", "mailto:business@caafral.com?subject=Research%20and%20Market%20Access%20-%20quotation%20request"] },
    { es: ["Representación", "Representación comercial", "Desarrollo comercial continuo y coordinación de socios bajo un mandato definido.", "Desde $1,500 / mes", "Solicitar cotización", "mailto:business@caafral.com?subject=Representaci%C3%B3n%20comercial%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Representation", "Commercial Representation", "Ongoing commercial development and partner coordination under a defined mandate.", "From $1,500 / month", "Request a quotation", "mailto:business@caafral.com?subject=Commercial%20Representation%20-%20quotation%20request"] },
    { es: ["Proyecto", "Proyecto de entrada al mercado", "Proyecto a medida para búsqueda de socios, acceso a mercado y desarrollo comercial.", "Desde $4,500", "Solicitar cotización", "mailto:business@caafral.com?subject=Proyecto%20de%20entrada%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Project", "Market Entry Project", "A tailored project for partner outreach, market access and commercial development.", "From $4,500", "Request a quotation", "mailto:business@caafral.com?subject=Market%20Entry%20Project%20-%20quotation%20request"] },
  ],
  "uk-venture": [
    { es: ["Mapeo", "Búsqueda de socios", "Un mapa enfocado de fondos, inversionistas, redes y puntos de entrada relevantes al ecosistema.", "Desde $1,250", "Solicitar cotización", "mailto:business@caafral.com?subject=B%C3%BAsqueda%20de%20socios%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Mapping", "Partner Discovery", "A focused map of funds, investors, networks and relevant ecosystem entry points.", "From $1,250", "Request a quotation", "mailto:business@caafral.com?subject=Partner%20Discovery%20-%20quotation%20request"] },
    { es: ["Sesión informativa", "Sesión informativa del ecosistema", "Sesión enfocada para entender el ecosistema y prepararte para conversaciones relevantes.", "$250 · 45 min", "Paga seguro", "https://buy.stripe.com/9B6dR2dKIaRm3T3fKTg7e08"], en: ["Briefing", "Ecosystem Briefing", "A focused session to understand the ecosystem and prepare for relevant conversations.", "$250 · 45 min", "Pay securely", "https://buy.stripe.com/9B6dR2dKIaRm3T3fKTg7e08"] },
    { es: ["Evaluación", "Investigación y acceso al mercado", "Revisión de posicionamiento, compatibilidad con el ecosistema y posibles siguientes pasos. La inversión nunca está garantizada.", "Desde $1,500", "Solicitar cotización", "mailto:business@caafral.com?subject=Investigaci%C3%B3n%20y%20acceso%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Assessment", "Research & Market Access", "A review of positioning, ecosystem fit and potential next steps. Investment is never guaranteed.", "From $1,500", "Request a quotation", "mailto:business@caafral.com?subject=Research%20and%20Market%20Access%20-%20quotation%20request"] },
  ],
  "middle-east": [],
  "us-mexico": [
    { es: ["Introducción", "Presentación comercial calificada", "Una introducción relevante y mutuamente acordada según tu objetivo de negocio y perfil objetivo.", "$350", "Paga seguro", "https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02"], en: ["Introduction", "Qualified Business Introduction", "A relevant, mutually agreed introduction based on your business objective and target profile.", "$350", "Pay securely", "https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02"] },
    { es: ["Investigación", "Investigación y acceso al mercado", "Investigación enfocada del contexto de mercado mexicano, actores relevantes y consideraciones prácticas de entrada.", "Desde $1,500", "Solicitar cotización", "mailto:business@caafral.com?subject=Investigaci%C3%B3n%20y%20acceso%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Research", "Research & Market Access", "Focused research on the Mexican market, relevant players and practical entry considerations.", "From $1,500", "Request a quotation", "mailto:business@caafral.com?subject=Research%20and%20Market%20Access%20-%20quotation%20request"] },
    { es: ["Proyecto", "Proyecto de entrada al mercado", "Proyecto a medida para búsqueda de socios, acceso a mercado y desarrollo comercial.", "Desde $4,500", "Solicitar cotización", "mailto:business@caafral.com?subject=Proyecto%20de%20entrada%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n"], en: ["Project", "Market Entry Project", "A tailored project for partner outreach, market access and commercial development.", "From $4,500", "Request a quotation", "mailto:business@caafral.com?subject=Market%20Entry%20Project%20-%20quotation%20request"] },
  ],
};

export default function PricingPage({ english }) {
  const [selected, setSelected] = useState("mexico-us");
  const corridor = corridors.find(({ id }) => id === selected);
  const items = offerings[selected];

  useEffect(() => {
    const corridorParam = new URLSearchParams(window.location.search).get("corridor");
    if (corridors.some(({ id }) => id === corridorParam)) setSelected(corridorParam);
  }, []);

  return (
    <>
      <Head>
        <title>{english ? "Pricing | THE CORRIDOR BUILDER" : "Precios | THE CORRIDOR BUILDER"}</title>
        <meta name="description" content={english ? "Explore services and pricing by business corridor." : "Explora servicios y precios por corredor de negocio."} />
      </Head>
      <main className="pricing-page">
        <section className="pricing-hero">
          <div className="wrap">
            <p className="eyebrow eyebrow-light">{english ? "DEFINED SCOPE · PRICED IN USD" : "ALCANCE DEFINIDO · PRECIOS EN USD"}</p>
            <h1>{english ? "Services & pricing" : "Servicios y precios"}</h1>
            <p>{english ? "Select a corridor to explore the services available for your market." : "Selecciona un corredor para explorar los servicios disponibles para tu mercado."}</p>
          </div>
        </section>
        <section className="pricing-catalog mono-section" id="pricing">
          <div className="wrap">
            <div className="pricing-tabs" role="tablist" aria-label={english ? "Select a corridor" : "Selecciona un corredor"}>
              {corridors.map((item, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === item.id}
                  aria-controls="corridor-pricing-panel"
                  id={`pricing-tab-${item.id}`}
                  className="pricing-tab"
                  key={item.id}
                  onClick={() => setSelected(item.id)}
                  onKeyDown={(event) => {
                    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
                    event.preventDefault();
                    const tabs = Array.from(event.currentTarget.parentElement.querySelectorAll('[role="tab"]'));
                    const direction = event.key === "ArrowRight" ? 1 : -1;
                    const nextTab = tabs[(tabs.indexOf(event.currentTarget) + direction + tabs.length) % tabs.length];
                    nextTab.focus();
                    nextTab.click();
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>{english ? item.en : item.es}
                </button>
              ))}
            </div>
            <div id="corridor-pricing-panel" role="tabpanel" aria-labelledby={`pricing-tab-${selected}`} key={selected} className="pricing-panel">
              <div className="pricing-panel__head">
                <p className="eyebrow">{english ? "SELECTED CORRIDOR" : "CORREDOR SELECCIONADO"}</p>
                <h2>{english ? corridor.en : corridor.es}</h2>
                <a className="text-link" href={english ? corridor.routeEn : corridor.routeEs}>{english ? "Explore corridor" : "Explorar corredor"} ↗</a>
              </div>
              {selected === "middle-east" ? (
                <article className="pricing-card pricing-card--partner">
                  <p className="eyebrow">{english ? "CONTRACTUAL PARTNER" : "SOCIO CONTRACTUAL"}</p>
                  <h3>Mouj Solutions</h3>
                  <p>{english ? "Scope, delivery and commercial terms are confirmed with the relevant provider before work begins." : "El alcance, la entrega y los términos comerciales se confirman con el proveedor relevante antes de iniciar el trabajo."}</p>
                  <a className="btn btn--gold" href={english ? "/en/middle-east" : "/es/middle-east"}>{english ? "View partner services" : "Ver servicios del socio"}</a>
                </article>
              ) : (
                <div className="pricing-grid">
                  {items.map((item, index) => {
                    const [label, title, description, price, action, href] = item[english ? "en" : "es"];
                    return (
                      <article className="pricing-card" key={`${selected}-${index}`}>
                        <span className="pricing-card__index">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                        <p className="eyebrow">{label}</p>
                        <h3>{title}</h3>
                        <p>{description}</p>
                        <div className="pricing-card__price">{price}</div>
                        <a className="btn btn--gold" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener" : undefined}>{action}</a>
                      </article>
                    );
                  })}
                </div>
              )}
              {selected !== "middle-east" && (
                <div className="payment-note">
                  <strong>{english ? "Transparent pricing. Defined scope. Secure online payment." : "Precios transparentes. Alcance definido. Pago seguro en línea."}</strong>
                  <p>{english ? "Services marked “from” require confirmation of the final scope and quotation before payment. Introductions depend on relevance, availability and mutual consent; outcomes are not guaranteed." : "Los servicios con precio «desde» requieren confirmación del alcance y presupuesto final antes del pago. Las introducciones dependen de pertinencia, disponibilidad y consentimiento mutuo; no se garantizan resultados."}</p>
                  <span>{english ? "Secure online payments powered by Stripe." : "Pagos seguros en línea procesados por Stripe."}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
