import { createFileRoute } from "@tanstack/react-router";
import { Heart, Users, Compass } from "lucide-react";
import { pageHead, images } from "@/lib/tourism";
import {
  PageHero,
  Eyebrow,
  DestinationSection,
  ProcessSection,
  CtaSection,
} from "@/components/tourism-sections";
export const Route = createFileRoute("/viajes-de-promocion")({
  head: () =>
    pageHead(
      "Viajes de promoción",
      "Planea un viaje de promoción con Waiky Adventours. Destinos, experiencias grupales y una propuesta personalizada para compartir grandes recuerdos.",
    ),
  component: Page,
});
function Page() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="UNA ETAPA ESPECIAL. UN VIAJE PARA RECORDAR."
        title="Su promoción merece una gran aventura."
        text="Celebren lo que han compartido y descubran juntos lo que viene. Organicemos un viaje tan especial como su grupo."
        image={images.cuscoExperience}
      />
      <section className="section">
        <div className="container">
          <div className="intro-copy">
            <Eyebrow>EL RECUERDO QUE VIAJA CON USTEDES</Eyebrow>
            <h2>
              Un destino compartido.
              <br />
              Una historia de promoción.
            </h2>
            <p>
              Acompañamos a los comités de promoción, familias y responsables de grupo a planificar
              una experiencia turística personalizada. Cuéntanos el destino, las fechas y lo que
              quieren vivir juntos.
            </p>
          </div>
          <div className="info-grid">
            {[
              {
                icon: Heart,
                title: "Momentos que unen",
                text: "Compartan nuevas experiencias y denle un recuerdo especial a esta etapa.",
              },
              {
                icon: Compass,
                title: "Su viaje, a su medida",
                text: "La propuesta considera el destino, las fechas y las preferencias de su grupo.",
              },
              {
                icon: Users,
                title: "Planificación acompañada",
                text: "Orientación para responsables y comités, con servicios y condiciones claros en la cotización.",
              },
            ].map((c) => (
              <article className="info-card" key={c.title}>
                <c.icon size={30} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <DestinationSection />
      <ProcessSection />
      <CtaSection />
    </main>
  );
}
