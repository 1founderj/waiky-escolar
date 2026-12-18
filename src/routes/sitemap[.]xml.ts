import { createFileRoute } from "@tanstack/react-router";
import { destinations } from "@/lib/tourism";
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          "/",
          "/paseos-escolares",
          "/destinos",
          "/excursiones",
          "/viajes-de-promocion",
          "/organizacion-del-viaje",
          "/contacto",
          "/privacidad",
          "/creditos",
          ...destinations.map((d) => `/destinos/${d.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${origin.replace(/&/g, "&amp;").replace(/</g, "&lt;")}${path}</loc></url>`).join("")}</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
