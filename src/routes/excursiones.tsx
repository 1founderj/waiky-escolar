import { createFileRoute } from "@tanstack/react-router";
import { pageHead, images } from "@/lib/tourism";
import {
  PageHero,
  ExperienceSection,
  GallerySection,
  CtaSection,
} from "@/components/tourism-sections";
export const Route = createFileRoute("/excursiones")({
  head: () =>
    pageHead(
      "Excursiones y experiencias",
      "Experiencias culturales, de naturaleza y recreativas para grupos escolares. Comparte una nueva aventura turística con Waiky Adventours.",
    ),
  component: Page,
});
function Page() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="EXPLORAR ES EL COMIENZO"
        title="Lo mejor del viaje es lo que viven juntos."
        text="Cultura, naturaleza y momentos compartidos que hacen de una excursión algo especial."
        image={images.sillarExperience}
      />
      <ExperienceSection />
      <section className="section">
        <div className="container intro-copy">
          <h2>
            Cada experiencia empieza
            <br />
            con su forma de viajar.
          </h2>
          <p>
            Un encuentro con la cultura local, la contemplación de un paisaje o una salida
            recreativa. Te ayudamos a encontrar alternativas para tu grupo y confirmamos las
            actividades disponibles antes de preparar el viaje.
          </p>
          <p className="notice">
            Las actividades se coordinan según destino, edades, fechas y condiciones de acceso. No
            se ofrecen deportes de aventura ni actividades no confirmadas como parte automática del
            paseo.
          </p>
        </div>
      </section>
      <GallerySection />
      <CtaSection />
    </main>
  );
}
