import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/tourism";
import { PageHero, DestinationCards, Eyebrow, CtaSection } from "@/components/tourism-sections";
export const Route = createFileRoute("/destinos/")({
  validateSearch: (s: Record<string, unknown>): { tipo?: string } =>
    typeof s["tipo"] === "string" ? { tipo: s["tipo"] } : {},
  head: () =>
    pageHead(
      "Destinos para paseos escolares",
      "Descubre Ruta del Sillar, Laguna de Salinas, Campiña Arequipeña y Cusco. Consulta una propuesta turística personalizada para tu institución.",
    ),
  component: Page,
});
function Page() {
  const { tipo } = Route.useSearch();
  const filter = ["Cultura", "Naturaleza", "Recreación"].includes(tipo ?? "")
    ? (tipo ?? "Todas")
    : "Todas";
  return (
    <main id="main-content">
      <PageHero
        eyebrow="DESTINOS QUE INVITAN A DESCUBRIR"
        title="Su próxima aventura tiene un lugar."
        text="Desde la tierra volcánica de Arequipa hasta la historia de Cusco. Elijan dónde comenzar sus próximos recuerdos."
      />
      <section className="section">
        <div className="container">
          <Eyebrow>EXPLORA NUESTRAS PROPUESTAS</Eyebrow>
          <div className="section-heading">
            <div>
              <h2>Encuentra el destino de tu grupo.</h2>
              <p>Consulta las fechas, actividades y condiciones para cada experiencia.</p>
            </div>
          </div>
          <div className="filter-tabs" aria-label="Tipo de destino">
            {["Todas", "Cultura", "Naturaleza", "Recreación"].map((t) => (
              <Link
                key={t}
                to="/destinos"
                search={t === "Todas" ? {} : { tipo: t }}
                className={filter === t ? "selected" : ""}
              >
                {t}
              </Link>
            ))}
          </div>
          <DestinationCards filter={filter} />
          <p className="photo-attribution">
            Fotografías auténticas de los destinos.{" "}
            <Link to="/creditos">Ver autores y licencias.</Link>
          </p>
        </div>
      </section>
      <CtaSection />
    </main>
  );
}
