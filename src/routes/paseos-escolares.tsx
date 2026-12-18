import { createFileRoute, Link } from "@tanstack/react-router";
import { Mountain, Compass, Sun, ArrowUpRight } from "lucide-react";
import { pageHead } from "@/lib/tourism";
import {
  PageHero,
  Eyebrow,
  CtaSection,
  DestinationSection,
  FaqSection,
} from "@/components/tourism-sections";
export const Route = createFileRoute("/paseos-escolares")({
  head: () =>
    pageHead(
      "Paseos escolares",
      "Paseos turísticos personalizados para colegios e instituciones. Descubre cultura, naturaleza y experiencias grupales con Waiky desde Arequipa.",
    ),
  component: Page,
});
function Page() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="SALIR DE LA RUTINA. ENTRAR EN LA AVENTURA."
        title="Un paseo, mil recuerdos por compartir."
        text="Experiencias turísticas pensadas para que cada grupo descubra, explore y disfrute de viajar juntos."
      />
      <section className="section">
        <div className="container">
          <div className="intro-copy">
            <Eyebrow>TURISMO PARA TU COLEGIO</Eyebrow>
            <h2>
              El mundo se descubre
              <br />
              mejor en buena compañía.
            </h2>
            <p>
              Waiky Adventours acompaña a las instituciones educativas a organizar paseos escolares
              y excursiones. Cuéntanos cómo es tu grupo y preparemos una propuesta con destinos,
              fechas y experiencias a su medida.
            </p>
          </div>
          <div className="info-grid">
            {[
              {
                icon: Sun,
                title: "Una salida para compartir",
                text: "Consulta propuestas de excursiones de un día y actividades recreativas, según el destino y las necesidades del grupo.",
              },
              {
                icon: Compass,
                title: "Encuentros con la cultura",
                text: "Descubran juntos las tradiciones, la arquitectura y las historias que hacen especial cada lugar.",
              },
              {
                icon: Mountain,
                title: "Naturaleza y nuevos paisajes",
                text: "Exploren entornos naturales con un recorrido adecuado al grupo, al clima y a las condiciones del destino.",
              },
            ].map((c) => (
              <article className="info-card" key={c.title}>
                <c.icon size={30} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link to="/contacto" className="text-link">
                  Consultar propuesta <ArrowUpRight size={17} />
                </Link>
              </article>
            ))}
          </div>
          <p className="notice">
            Cada propuesta define sus actividades y servicios. La duración, los accesos y la
            disponibilidad se confirman durante la cotización.
          </p>
        </div>
      </section>
      <DestinationSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
