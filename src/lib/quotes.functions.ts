import { createServerFn } from "@tanstack/react-start";
import { quoteSchema } from "./quote-schema";
export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => quoteSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { trap, ...fields } = data;
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin
      .from("quote_requests")
      .insert({
        ...fields,
        id,
        email: data.email || null,
        budget: data.budget || null,
        comments: data.comments || null,
      });
    if (error) {
      console.error("Quote storage failed", error.code);
      return {
        ok: false,
        message: "No pudimos guardar la solicitud. Inténtalo de nuevo o contacta por WhatsApp.",
      };
    }
    if (!trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        {
          subject: "Nueva solicitud de paseo escolar — Waiky",
          text: `Responsable: ${data.responsible_name}\nInstitución: ${data.institution_name}\nTipo: ${data.institution_type}\nExperiencia: ${data.experience_type}\nDestino: ${data.destination}\nParticipantes: ${data.participants}\nFecha: ${data.tentative_date}\nWhatsApp: ${data.whatsapp}\nCorreo: ${data.email || "No indicado"}\nPresupuesto: ${data.budget || "No indicado"}\nComentarios: ${data.comments || "Sin comentarios"}\nReferencia: ${id}`,
          ...(data.email ? { replyTo: data.email } : {}),
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `quote-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
    }
    return {
      ok: true,
      message:
        "Tu solicitud quedó guardada. Gracias por compartir la próxima aventura de tu grupo.",
    };
  });
