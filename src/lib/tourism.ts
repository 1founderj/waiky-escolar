import hero from "@/assets/paseo-arequipa.webp";
import sillarExperience from "@/assets/experiencia-sillar.webp";
import salinasExperience from "@/assets/experiencia-salinas.webp";
import cuscoExperience from "@/assets/experiencia-cusco.webp";
import realExperience from "@/assets/excursion-waiky.jpg";
import sillar from "@/assets/destino-sillar.webp";
import salinas from "@/assets/destino-salinas.webp";
import campina from "@/assets/destino-campina.webp";
import cusco from "@/assets/destino-cusco.webp";
export const images = {
  hero,
  sillarExperience,
  salinasExperience,
  cuscoExperience,
  realExperience,
};
export const destinations = [
  {
    slug: "ruta-del-sillar",
    name: "Ruta del Sillar",
    region: "Arequipa",
    category: "Cultura",
    image: sillar,
    photoDescription:
      "Detalle del arte del tallado en sillar de Arequipa; no representa las canteras.",
    tagline: "La historia de la Ciudad Blanca, tallada en piedra.",
    description:
      "Descubre el sillar, la piedra volcánica que da identidad a Arequipa, y el trabajo artesanal que transforma sus canteras en un encuentro con la cultura local.",
    highlights: [
      "Paisajes de las canteras",
      "Tradición del tallado en sillar",
      "Identidad y patrimonio arequipeño",
    ],
    advice:
      "Lleva protección solar, agua y calzado cómodo. El recorrido y las visitas se acuerdan según las características del grupo.",
    author: "Gustavo Muñoz Clos",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source:
      "https://commons.wikimedia.org/wiki/File:El_arte_del_tallado_del_sillar_en_Arequipa_-_panoramio.jpg",
  },
  {
    slug: "laguna-de-salinas",
    name: "Laguna de Salinas",
    region: "Arequipa",
    category: "Naturaleza",
    image: salinas,
    tagline: "Un paisaje andino que invita a mirar más lejos.",
    description:
      "La Laguna de Salinas forma parte de la Reserva Nacional de Salinas y Aguada Blanca. Un entorno de altura donde los paisajes salinos, las montañas y la vida silvestre muestran otra cara de Arequipa.",
    highlights: [
      "Paisajes de la laguna y el salar",
      "Entorno natural altoandino",
      "Observación del paisaje y fotografía",
    ],
    advice:
      "Es un destino de altura. Consulta la adecuación para tu grupo, las condiciones de acceso y la temporada; el paisaje cambia durante el año.",
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source:
      "https://commons.wikimedia.org/wiki/File:Laguna_de_Salinas,_Arequipa,_Per%C3%BA,_2015-08-02,_DD_16-19_PAN.JPG",
  },
  {
    slug: "campina-arequipena",
    name: "Campiña Arequipeña",
    region: "Arequipa",
    category: "Recreación",
    image: campina,
    tagline: "Cerca de la ciudad, lejos de lo cotidiano.",
    description:
      "Paisajes verdes, miradores y tradiciones locales acompañan una salida por la campiña de Arequipa. Una oportunidad para compartir en grupo y descubrir el entorno de la Ciudad Blanca.",
    highlights: [
      "Vistas de la campiña",
      "Miradores y paisajes volcánicos",
      "Tradiciones de Arequipa",
    ],
    advice:
      "Define con tu asesor los lugares de visita y las actividades. No todos los puntos están incluidos en una misma propuesta.",
    author: "Shoestring / Wikivoyage",
    license: "CC BY-SA 1.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/1.0/",
    source:
      "https://commons.wikimedia.org/wiki/File:Countryside,_seen_from_Mirador_de_Carmen_Alto,_Arequipa,_Peru.JPG",
  },
  {
    slug: "cusco",
    name: "Cusco",
    region: "Perú",
    category: "Cultura",
    image: cusco,
    tagline: "Un viaje para compartir historia y nuevos recuerdos.",
    description:
      "Recorre una ciudad donde la arquitectura andina y colonial conviven en calles, plazas y rincones llenos de historia. Cusco abre posibilidades para un viaje grupal cultural o de promoción personalizado.",
    highlights: ["Plaza de Armas", "Calles y arquitectura del centro histórico", "Cultura andina"],
    advice:
      "Planifica con anticipación y considera la adaptación a la altura. Las visitas, los traslados y las reservas se definen en la cotización.",
    author: "karlnorling",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Plaza_de_Armas_Cusco,_Peru.jpg",
  },
];
export const navigation = [
  { to: "/", label: "Inicio" },
  { to: "/paseos-escolares", label: "Paseos escolares" },
  { to: "/destinos", label: "Destinos" },
  { to: "/excursiones", label: "Excursiones" },
  { to: "/viajes-de-promocion", label: "Viajes de promoción" },
  { to: "/organizacion-del-viaje", label: "Organiza tu viaje" },
] as const;
export const whatsappUrl =
  "https://wa.me/51974748986?text=" +
  encodeURIComponent(
    "Hola, estoy interesado/a en organizar un paseo escolar con Waiky Adventours. Me gustaría recibir información y una cotización.",
  );
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Waiky Adventours` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Waiky Adventours` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
