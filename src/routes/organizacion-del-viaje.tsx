import { createFileRoute } from "@tanstack/react-router";
import { Compass, CalendarDays, Bus, FileCheck, Camera, MapPin } from "lucide-react";
import { pageHead } from "@/lib/tourism";
import {
  PageHero,
  Eyebrow,
  ProcessSection,
  FaqSection,
  CtaSection,
} from "@/components/tourism-sections";
export const Route = createFileRoute("/organizacion-del-viaje")({
  head: () =>
    pageHead(
      "Organización del viaje",
      "Conoce cómo planificar un paseo escolar con Waiky: asesoramiento, fechas, reservas y coordinación de servicios según la propuesta de tu grupo.",
    ),
  component: Page,
});
function Page() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="DE LA PRIMERA IDEA A LOS DETALLES"
        title="Organizarlo también es parte de la aventura."
        text="Te acompañamos a dar forma al viaje, con una propuesta clara y personalizada para tu institución."
      />
      <ProcessSection />
      <section className="section ivory">
        <div className="container">
          <Eyebrow>PLANIFICACIÓN CON SENTIDO</Eyebrow>
          <h2>Los detalles cuentan.</h2>
          <div className="info-grid">
            {[
              {
                icon: Compass,
                title: "Asesoramiento",
                text: "Conversemos sobre los intereses del grupo y las alternativas de experiencia.",
              },
              {
                icon: CalendarDays,
                title: "Fechas y reservas",
                text: "Coordinamos las fechas y las reservas contempladas en la propuesta, según disponibilidad.",
              },
              {
                icon: MapPin,
                title: "Destino personalizado",
                text: "Definimos contigo el destino y los puntos de visita del viaje.",
              },
              {
                icon: Bus,
                title: "Traslados por consultar",
                text: "Consulta la coordinación de traslados desde la institución al aeropuerto o estación y viceversa.",
              },
              {
                icon: FileCheck,
                title: "Documentos y permisos",
                text: "Orientación sobre documentación y permisos notariales cuando correspondan; confirma los requisitos aplicables a tu grupo.",
              },
              {
                icon: Camera,
                title: "Recuerdos en video",
                text: "Consulta la posibilidad de incluir filmación de video, sus condiciones y autorizaciones.",
              },
            ].map((c) => (
              <article className="info-card" key={c.title}>
                <c.icon size={28} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
          <p className="notice">
            Los servicios adicionales están sujetos a confirmación. La cotización especifica cuáles
            se incluyen, sus condiciones y los acuerdos comerciales.
          </p>
        </div>
      </section>
      <FaqSection />
      <CtaSection />
    </main>
  );
}
