import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";
import { destinations, pageHead } from "@/lib/tourism";
import { Eyebrow, CtaSection } from "@/components/tourism-sections";
export const Route = createFileRoute("/destinos/$slug")({
  loader: ({ params }) => {
    const d = destinations.find((d) => d.slug === params.slug);
    if (!d) throw notFound();
    return d;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Destino",
      loaderData?.description ?? "Descubre nuestros destinos turísticos.",
    ),
  errorComponent: () => (
    <div className="not-found">
      <h1>No pudimos cargar este destino.</h1>
      <Link to="/destinos" className="button">
        Ver destinos
      </Link>
    </div>
  ),
  notFoundComponent: () => (
    <div className="not-found">
      <h1>Destino no encontrado</h1>
      <Link to="/destinos" className="button">
        Ver destinos
      </Link>
    </div>
  ),
  component: Page,
});
function Page() {
  const d = Route.useLoaderData();
  return (
    <main id="main-content">
      <section className="page-hero">
        <img src={d.image} alt={d.name} fetchPriority="high" />
        <div className="container">
          <Eyebrow>
            {d.region.toUpperCase()} · {d.category.toUpperCase()}
          </Eyebrow>
          <h1>{d.name}</h1>
          <p>{d.tagline}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="photo-attribution">
            {"photoDescription" in d ? d.photoDescription + " " : ""}Fotografía: {d.author} ·{" "}
            <a href={d.source} target="_blank" rel="noreferrer">
              Wikimedia Commons
            </a>{" "}
            ·{" "}
            <a href={d.licenseUrl} target="_blank" rel="noreferrer">
              {d.license}
            </a>{" "}
            · Adaptada a WebP y recortada para su presentación.
          </p>
          <div className="detail-grid">
            <article>
              <Eyebrow>DESCUBRIR EN BUENA COMPAÑÍA</Eyebrow>
              <h2>Una experiencia para tu grupo.</h2>
              <p>{d.description}</p>
              <h3 style={{ marginTop: 35 }}>Lo que hace especial este destino</h3>
              <ul>
                {d.highlights.map((h) => (
                  <li key={h}>
                    <Check size={18} />
                    {h}
                  </li>
                ))}
              </ul>
              <p>
                Los puntos de visita y las actividades se acuerdan en la propuesta. No constituyen
                un itinerario ni servicios incluidos automáticamente.
              </p>
            </article>
            <aside className="detail-aside">
              <h3>Preparemos su próximo paseo.</h3>
              <p>{d.advice}</p>
              <Link to="/contacto" search={{ destino: d.name }} className="button">
                Cotizar este destino <ArrowUpRight size={18} />
              </Link>
              <p className="form-note">Propuesta personalizada · Disponibilidad según fechas.</p>
            </aside>
          </div>
        </div>
      </section>
      <CtaSection />
    </main>
  );
}
