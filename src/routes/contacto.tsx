import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { pageHead, whatsappUrl } from "@/lib/tourism";
import { PageHero, Eyebrow } from "@/components/tourism-sections";
import { QuoteForm } from "@/components/quote-form";
export const Route = createFileRoute("/contacto")({
  validateSearch: (s: Record<string, unknown>): { destino?: string } =>
    typeof s["destino"] === "string" ? { destino: s["destino"] } : {},
  head: () =>
    pageHead(
      "Contacto y cotización",
      "Solicita una cotización personalizada para tu paseo escolar o viaje de promoción. Contacta con Waiky Adventours en Arequipa.",
    ),
  component: Page,
});
function Page() {
  const { destino } = Route.useSearch();
  return (
    <main id="main-content">
      <PageHero
        eyebrow="EMPECEMOS A PLANIFICAR"
        title="La aventura empieza con un hola."
        text="Cuéntanos sobre tu grupo. Te ayudaremos a encontrar su próximo destino."
      />
      <section className="section">
        <div className="container contact-grid">
          <aside className="contact-aside">
            <Eyebrow>CONVERSEMOS</Eyebrow>
            <h2>
              Estamos cerca,
              <br />
              para llevarlos más lejos.
            </h2>
            <p>
              ¿Tienen una idea o todavía están explorando? Puedes completar el formulario o hablar
              con un asesor.
            </p>
            <div className="contact-method">
              <MessageCircle size={22} />
              <div>
                <strong>WhatsApp</strong>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    window.__lovableEvents?.track?.("project.whatsapp_clicked", {
                      placement: "contact",
                    })
                  }
                >
                  +51 974 748 986
                </a>
              </div>
            </div>
            <div className="contact-method">
              <Phone size={22} />
              <div>
                <strong>Llámanos</strong>
                <a href="tel:+5154215514">(054) 215514</a>
                <br />
                <a href="tel:+51959538164">+51 959 538 164</a>
              </div>
            </div>
            <div className="contact-method">
              <Mail size={22} />
              <div>
                <strong>Escríbenos</strong>
                <a href="mailto:waikyadventours@hotmail.com">waikyadventours@hotmail.com</a>
              </div>
            </div>
            <div className="contact-method">
              <MapPin size={22} />
              <div>
                <strong>Encuéntranos en Arequipa</strong>
                <p>
                  Calle Santa Marta 101,
                  <br />
                  Cercado, Arequipa, Perú.
                </p>
              </div>
            </div>
            <p className="notice">
              Planifica con anticipación. Recomendamos seis meses para organizar viajes,
              especialmente en fechas de alta demanda. Consulta también opciones para fechas más
              próximas.
            </p>
          </aside>
          <QuoteForm {...(destino ? { destination: destino } : {})} />
        </div>
      </section>
    </main>
  );
}
