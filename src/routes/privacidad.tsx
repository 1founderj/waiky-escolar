import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/tourism";
import { Eyebrow } from "@/components/tourism-sections";
export const Route = createFileRoute("/privacidad")({
  head: () =>
    pageHead(
      "Política de privacidad",
      "Información sobre el uso de datos del formulario de cotización de Waiky Adventours.",
    ),
  component: Page,
});
function Page() {
  return (
    <main id="main-content">
      <section className="section">
        <article className="container article-copy">
          <Eyebrow>INFORMACIÓN CLARA</Eyebrow>
          <h1 style={{ fontSize: 48 }}>Política de privacidad</h1>
          <p>
            Esta página describe el uso de los datos que facilitas para solicitar una cotización de
            paseos escolares o viajes de promoción a Waiky Adventours.
          </p>
          <h2>Quién atiende tu solicitud</h2>
          <p>
            Waiky Adventours, Calle Santa Marta 101, Cercado, Arequipa, Perú. Contacto:{" "}
            <a href="mailto:waikyadventours@hotmail.com">waikyadventours@hotmail.com</a>.
          </p>
          <h2>Qué información solicitamos</h2>
          <p>
            Datos del responsable y de la institución, tipo de experiencia, destino de interés,
            cantidad aproximada de participantes, fecha tentativa y número de WhatsApp. El correo,
            presupuesto y comentarios son opcionales. No solicitamos nombres, documentos ni otros
            datos personales de estudiantes.
          </p>
          <h2>Para qué usamos tus datos</h2>
          <p>
            Para registrar la solicitud, evaluar las necesidades del grupo y coordinar una respuesta
            y propuesta turística. El envío no confirma una reserva. La información se almacena de
            forma privada en Lovable Cloud y no se publica ni se muestra a otros visitantes.
          </p>
          <h2>Cómo contactamos contigo</h2>
          <p>
            Podemos utilizar los datos de contacto que proporcionas para atender la solicitud. Abrir
            un enlace a WhatsApp o a una red social te lleva al servicio externo correspondiente;
            puedes consultar sus políticas antes de compartir información allí.
          </p>
          <h2>Consultas sobre tus datos</h2>
          <p>
            Para consultar el uso de tus datos o solicitar su corrección o eliminación, escribe a
            waikyadventours@hotmail.com e indica cómo identificar tu solicitud. No incluyas
            documentos personales de estudiantes.
          </p>
          <h2>Medición del sitio</h2>
          <p>
            La web puede registrar visitas, consultas de destinos, clics de WhatsApp y el envío
            correcto de cotizaciones para evaluar su funcionamiento. Los eventos personalizados de
            esta web no incluyen nombres, teléfonos, correos ni el texto del formulario.
          </p>
          <h2>Imágenes</h2>
          <p>
            Las escenas de estudiantes generadas con IA se identifican como ilustrativas y no
            representan colegios reales ni viajes realizados. La fotografía aportada por Waiky se
            utiliza con autorización. Las fotografías de destinos conservan sus créditos y
            licencias.
          </p>
        </article>
      </section>
    </main>
  );
}
