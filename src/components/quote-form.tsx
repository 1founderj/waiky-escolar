import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { submitQuote } from "@/lib/quotes.functions";
import { quoteSchema } from "@/lib/quote-schema";
import { whatsappUrl } from "@/lib/tourism";
export function QuoteForm({ destination }: { destination?: string }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState("");
  const save = useServerFn(submitQuote);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: (result) => {
      if (result.ok) {
        setDone(true);
        setMessage(result.message);
        window.__lovableEvents?.track?.("project.quote_submitted", {});
      } else setError(result.message);
    },
    onError: () =>
      setError(
        "No pudimos enviar la solicitud. Tus datos siguen aquí; inténtalo de nuevo o contacta por WhatsApp.",
      ),
  });
  if (done)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={45} />
        <h2>¡El primer paso está dado!</h2>
        <p>{message}</p>
        <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">
          Continuar por WhatsApp <MessageCircle size={18} />
        </a>
        <p className="form-note">La solicitud no confirma una reserva ni disponibilidad.</p>
      </div>
    );
  return (
    <form
      className="quote-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (mutation.isPending) return;
        setError("");
        const f = new FormData(e.currentTarget);
        const input = {
          responsible_name: f.get("responsible_name"),
          institution_name: f.get("institution_name"),
          institution_type: f.get("institution_type"),
          experience_type: f.get("experience_type"),
          destination: f.get("destination"),
          participants: f.get("participants"),
          tentative_date: f.get("tentative_date"),
          whatsapp: f.get("whatsapp"),
          email: f.get("email"),
          budget: f.get("budget"),
          comments: f.get("comments"),
          privacy_consent: f.get("privacy_consent") === "on",
          trap: f.get("trap"),
        };
        const parsed = quoteSchema.safeParse(input);
        if (!parsed.success) {
          setError(parsed.error.issues[0]?.message ?? "Revisa los campos.");
          return;
        }
        mutation.mutate({ data: parsed.data });
      }}
    >
      <h2>Cuéntanos sobre su próximo paseo.</h2>
      <p>No necesitan tener todo decidido. Empecemos por lo que imaginan.</p>
      <div className="form-grid">
        <label>
          Nombre del responsable *
          <input
            name="responsible_name"
            required
            minLength={2}
            maxLength={150}
            autoComplete="name"
            placeholder="Tu nombre completo"
          />
        </label>
        <label>
          Institución educativa *
          <input
            name="institution_name"
            required
            minLength={2}
            maxLength={150}
            placeholder="Nombre del colegio o institución"
          />
        </label>
        <label>
          Tipo de institución *
          <select
            aria-label="Tipo de institución *"
            name="institution_type"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            <option>Colegio público</option>
            <option>Colegio privado</option>
            <option>Otra institución</option>
          </select>
        </label>
        <label>
          Tipo de experiencia *
          <select
            aria-label="Tipo de experiencia *"
            name="experience_type"
            required
            defaultValue=""
          >
            <option value="" disabled>
              ¿Qué tienen en mente?
            </option>
            <option>Paseo escolar</option>
            <option>Excursión cultural</option>
            <option>Naturaleza y recreación</option>
            <option>Viaje de promoción</option>
            <option>Propuesta personalizada</option>
          </select>
        </label>
        <label>
          Destino de interés *
          <select
            aria-label="Destino de interés *"
            name="destination"
            required
            defaultValue={
              ["Ruta del Sillar", "Laguna de Salinas", "Campiña Arequipeña", "Cusco"].includes(
                destination ?? "",
              )
                ? destination
                : "Aún no lo hemos decidido"
            }
          >
            <option>Aún no lo hemos decidido</option>
            <option>Ruta del Sillar</option>
            <option>Laguna de Salinas</option>
            <option>Campiña Arequipeña</option>
            <option>Cusco</option>
          </select>
        </label>
        <label>
          Participantes aproximados *
          <input
            name="participants"
            type="number"
            required
            min="1"
            max="10000"
            step="1"
            placeholder="Ej. 30"
          />
        </label>
        <label>
          Fecha tentativa *<input name="tentative_date" type="date" required />
        </label>
        <label>
          Número de WhatsApp *
          <input
            name="whatsapp"
            type="tel"
            required
            minLength={9}
            maxLength={22}
            autoComplete="tel"
            placeholder="Ej. +51 987 654 321"
          />
        </label>
        <label>
          Correo electrónico
          <input
            name="email"
            type="email"
            maxLength={254}
            autoComplete="email"
            placeholder="tu@correo.com (opcional)"
          />
        </label>
        <label>
          Presupuesto aproximado
          <input name="budget" maxLength={100} placeholder="Opcional · moneda y monto" />
        </label>
        <label className="full-field">
          ¿Qué les gustaría vivir?
          <textarea
            name="comments"
            maxLength={2000}
            placeholder="Cuéntanos sus ideas o necesidades (opcional)"
          />
        </label>
      </div>
      <label className="trap" aria-hidden="true">
        Deja este campo vacío
        <input name="trap" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="consent">
        <input type="checkbox" name="privacy_consent" required />
        <span>
          Acepto que Waiky use estos datos para atender mi solicitud, según la{" "}
          <Link to="/privacidad">política de privacidad</Link>. No incluiré datos personales de
          estudiantes.
        </span>
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Guardando solicitud…" : "Solicitar mi cotización"}{" "}
        <ArrowUpRight size={18} />
      </button>
      <p className="form-note">
        * Campos obligatorios. Cotización personalizada, sin compromiso de reserva.
      </p>
    </form>
  );
}
