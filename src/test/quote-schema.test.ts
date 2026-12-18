import { describe, it, expect } from "vitest";
import { quoteSchema } from "@/lib/quote-schema";
const valid = {
  responsible_name: "Responsable de prueba",
  institution_name: "Institución de prueba",
  institution_type: "Colegio privado",
  experience_type: "Paseo escolar",
  destination: "Aún no lo hemos decidido",
  participants: 30,
  tentative_date: "2027-06-18",
  whatsapp: "+51 987654321",
  email: "",
  budget: "",
  comments: "",
  privacy_consent: true,
  trap: "",
};
describe("Reglas de cotización de Waiky", () => {
  it("permite cotizar sin destino definido", () =>
    expect(quoteSchema.safeParse(valid).success).toBe(true));
  it("rechaza solicitudes sin institución", () =>
    expect(quoteSchema.safeParse({ ...valid, institution_name: "" }).success).toBe(false));
  it("rechaza cantidades sin participantes", () =>
    expect(quoteSchema.safeParse({ ...valid, participants: 0 }).success).toBe(false));
  it("rechaza cantidades fraccionarias", () =>
    expect(quoteSchema.safeParse({ ...valid, participants: 2.5 }).success).toBe(false));
  it("requiere consentimiento de privacidad", () =>
    expect(quoteSchema.safeParse({ ...valid, privacy_consent: false }).success).toBe(false));
  it("acepta fechas sin imponer seis meses como condición", () =>
    expect(quoteSchema.safeParse({ ...valid, tentative_date: "2026-12-20" }).success).toBe(true));
  it("rechaza una fecha inexistente", () =>
    expect(quoteSchema.safeParse({ ...valid, tentative_date: "2027-02-30" }).success).toBe(false));
  it("no permite ofrecer destinos no confirmados", () =>
    expect(quoteSchema.safeParse({ ...valid, destination: "Valle del Colca" }).success).toBe(
      false,
    ));
});
