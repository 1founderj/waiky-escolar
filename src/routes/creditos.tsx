import { createFileRoute } from "@tanstack/react-router";
import { destinations, pageHead } from "@/lib/tourism";
import { Eyebrow } from "@/components/tourism-sections";
export const Route = createFileRoute("/creditos")({
  head: () =>
    pageHead(
      "Créditos de fotografías",
      "Autores, fuentes y licencias de las fotografías de destinos utilizadas en la web de Waiky Adventours.",
    ),
  component: Page,
});
function Page() {
  return (
    <main id="main-content">
      <section className="section">
        <div className="container article-copy">
          <Eyebrow>IMÁGENES CON HISTORIA</Eyebrow>
          <h1 style={{ fontSize: 48 }}>Créditos de fotografías</h1>
          <p style={{ margin: "24px 0 35px" }}>
            Las fotografías auténticas de destinos se utilizan con sus licencias originales. Se han
            convertido a WebP y pueden aparecer recortadas para su presentación.
          </p>
          <div className="credit-list">
            {destinations.map((d) => (
              <article className="credit-item" key={d.slug}>
                <img src={d.image} alt={d.name} loading="lazy" />
                <div>
                  <h2>{d.name}</h2>
                  <p>
                    Fotografía: {d.author}
                    <br />
                    <a href={d.source} target="_blank" rel="noreferrer">
                      Archivo original en Wikimedia Commons
                    </a>{" "}
                    ·{" "}
                    <a href={d.licenseUrl} target="_blank" rel="noreferrer">
                      {d.license}
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>
          <h2 style={{ marginTop: 40, fontSize: 28 }}>Experiencias de estudiantes</h2>
          <p style={{ marginTop: 16 }}>
            Cuatro escenas ilustrativas generadas con IA para esta web. Las personas son ficticias y
            no se vinculan a colegios reales. La fotografía de excursionistas fue proporcionada y
            autorizada por Waiky.
          </p>
        </div>
      </section>
    </main>
  );
}
