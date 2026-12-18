import { z } from "zod";
const requiredText = z
  .string()
  .trim()
  .min(2, "Completa los campos obligatorios.")
  .max(150, "El texto es demasiado largo.");
export const quoteSchema = z.object({
  responsible_name: requiredText,
  institution_name: requiredText,
  institution_type: z.enum(["Colegio público", "Colegio privado", "Otra institución"]),
  experience_type: z.enum([
    "Paseo escolar",
    "Excursión cultural",
    "Naturaleza y recreación",
    "Viaje de promoción",
    "Propuesta personalizada",
  ]),
  destination: z.enum([
    "Aún no lo hemos decidido",
    "Ruta del Sillar",
    "Laguna de Salinas",
    "Campiña Arequipeña",
    "Cusco",
  ]),
  participants: z.coerce
    .number()
    .int("Indica una cantidad entera.")
    .min(1, "Indica al menos un participante.")
    .max(10000, "Consulta grupos mayores con un asesor."),
  tentative_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Indica una fecha tentativa.")
    .refine((v) => {
      const d = new Date(v + "T00:00:00Z");
      return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
    }, "La fecha no es válida."),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{9,22}$/, "Ingresa un número de WhatsApp válido."),
  email: z.union([
    z.literal(""),
    z.string().trim().email("Revisa el correo electrónico.").max(254),
  ]),
  budget: z.string().trim().max(100),
  comments: z.string().trim().max(2000, "Limita los comentarios a 2000 caracteres."),
  privacy_consent: z
    .boolean()
    .refine((v) => v, "Acepta el uso de tus datos para atender la solicitud."),
  trap: z.string().max(200).default(""),
});
export type QuoteInput = z.input<typeof quoteSchema>;
