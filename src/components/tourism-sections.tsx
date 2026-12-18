import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Users,
  CalendarDays,
  Sparkles,
  Mountain,
  Footprints,
  Heart,
  Check,
  Plus,
} from "lucide-react";
import { destinations, images } from "@/lib/tourism";
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span /> {children}
    </span>
  );
}
export function DestinationCards({ filter = "Todas" }: { filter?: string }) {
  return (
    <div className="destination-grid">
      {destinations
        .filter((d) => filter === "Todas" || d.category === filter)
        .map((d) => (
          <Link
            to="/destinos/$slug"
            params={{ slug: d.slug }}
            key={d.slug}
            className="destination-card"
            onClick={() =>
              window.__lovableEvents?.track?.("project.destination_opened", { destination: d.slug })
            }
          >
            <div className="card-photo">
              <img src={d.image} alt={d.name} loading="lazy" width="600" height="450" />
              <span className="photo-tag">{d.category}</span>
              <span className="photo-location">
                <MapPin size={12} />
                {d.region}
              </span>
            </div>
            <div className="destination-body">
              <h3>{d.name}</h3>
              <p>{d.tagline}</p>
              <span className="text-link">
                Descubrir destino <ArrowUpRight size={17} />
              </span>
            </div>
          </Link>
        ))}
    </div>
  );
}
export function DestinationSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>UN DESTINO, MUCHAS HISTORIAS</Eyebrow>
            <h2>¿A dónde los llevamos?</h2>
            <p>Descubre lugares que harán de su próximo paseo una gran experiencia.</p>
          </div>
          <Link to="/destinos" className="text-link">
            Ver todos los destinos <ArrowUpRight size={18} />
          </Link>
        </div>
        <DestinationCards />
      </div>
    </section>
  );
}
export function ExperienceSection() {
  const cards = [
    {
      title: "Cultura que se vive",
      text: "Descubran juntos las historias y tradiciones de nuestros destinos.",
      image: images.sillarExperience,
      icon: Compass,
    },
    {
      title: "Naturaleza que sorprende",
      text: "Cambien la rutina por paisajes que invitan a explorar.",
      image: images.salinasExperience,
      icon: Mountain,
    },
    {
      title: "Recuerdos en buena compañía",
      text: "Compartan nuevas experiencias y momentos fuera de lo cotidiano.",
      image: images.cuscoExperience,
      icon: Heart,
    },
  ];
  return (
    <section className="section ivory">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>MÁS QUE UN PASEO</Eyebrow>
            <h2>Experiencias para vivir juntos.</h2>
            <p>Descubrir, explorar y compartir. Cada grupo tiene su propia aventura.</p>
          </div>
          <Link to="/excursiones" className="text-link">
            Explorar experiencias <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="experience-grid">
          {cards.map((c) => (
            <Link to="/excursiones" className="experience-card" key={c.title}>
              <img
                src={c.image}
                alt="Imagen ilustrativa generada con estudiantes ficticios de excursión"
                loading="lazy"
                width="600"
                height="450"
              />
              <div className="experience-overlay">
                <c.icon size={25} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ArrowUpRight size={23} />
              </div>
            </Link>
          ))}
        </div>
        <p className="image-note">
          Imágenes ilustrativas generadas con IA. No representan colegios ni viajes reales.
        </p>
      </div>
    </section>
  );
}
export function ProcessSection() {
  const steps = [
    {
      icon: Users,
      title: "Cuéntanos sobre tu grupo",
      text: "Compártenos la institución, participantes y el tipo de viaje que imaginan.",
    },
    {
      icon: Compass,
      title: "Diseñamos su experiencia",
      text: "Exploramos destinos y fechas para preparar una propuesta personalizada.",
    },
    {
      icon: CalendarDays,
      title: "Coordinamos los detalles",
      text: "Definimos contigo los servicios, reservas y condiciones de la propuesta.",
    },
    {
      icon: Sparkles,
      title: "¡A crear recuerdos!",
      text: "Llega el momento de descubrir y compartir la aventura con tu grupo.",
    },
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="center-heading">
          <Eyebrow>EL VIAJE EMPIEZA CON UNA CONVERSACIÓN</Eyebrow>
          <h2>
            Ustedes sueñan el paseo.
            <br />
            Nosotros ayudamos a organizarlo.
          </h2>
          <p>Un proceso cercano, desde la primera idea hasta los detalles del viaje.</p>
        </div>
        <div className="process-grid">
          {steps.map((s, i) => (
            <article key={s.title}>
              <div className="step-icon">
                <s.icon size={26} />
                <span>0{i + 1}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <div className="center-action">
          <Link to="/organizacion-del-viaje" className="button outline">
            Conoce cómo lo organizamos <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">SU PRÓXIMA HISTORIA COMIENZA AQUÍ</span>
          <h2>
            Hagamos realidad
            <br />
            el próximo gran paseo.
          </h2>
          <p>Cuéntanos lo que imaginan. Preparemos una propuesta para su grupo.</p>
        </div>
        <Link to="/contacto" className="button light">
          Solicitar cotización <ArrowUpRight size={19} />
        </Link>
      </div>
      <Compass className="cta-decoration" size={320} strokeWidth={0.5} />
    </section>
  );
}
export function FaqSection() {
  const faqs = [
    [
      "¿Cómo solicito una cotización?",
      "Completa el formulario con los datos de tu institución y el paseo que tienen en mente. También puedes conversar con un asesor por WhatsApp.",
    ],
    [
      "¿Podemos cotizar sin elegir un destino?",
      "Sí. Selecciona «Aún no lo hemos decidido» y cuéntanos qué tipo de experiencia busca tu grupo.",
    ],
    [
      "¿Con cuánta anticipación conviene organizar el viaje?",
      "Recomendamos planificar con al menos seis meses de anticipación, especialmente si hay vuelos o fechas de alta demanda. Es una recomendación, no una condición para todos los paseos. Consulta las posibilidades para tus fechas.",
    ],
    [
      "¿Qué incluye el paseo escolar?",
      "Los servicios y actividades se definen en una propuesta personalizada. Consulta los traslados, reservas y servicios adicionales; no están incluidos automáticamente.",
    ],
    [
      "¿Se pueden personalizar las fechas y el grupo?",
      "Sí, la propuesta se prepara considerando los intereses de la institución, el número de participantes y las fechas tentativas, sujeta a disponibilidad.",
    ],
  ];
  return (
    <section className="section ivory">
      <div className="container faq-layout">
        <div>
          <Eyebrow>ANTES DE HACER LAS MALETAS</Eyebrow>
          <h2>
            Resolvemos
            <br />
            tus dudas.
          </h2>
          <p>
            Lo que necesitas saber para dar
            <br />
            el primer paso de su aventura.
          </p>
          <Link to="/contacto" className="text-link">
            Hablemos de tu paseo <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={19} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function PageHero({
  eyebrow,
  title,
  text,
  image = images.hero,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <section className="page-hero">
      <img
        src={image}
        alt="Estudiantes ficticios disfrutando de una excursión; imagen ilustrativa generada con IA"
        fetchPriority="high"
      />
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <span className="hero-credit">Imagen ilustrativa · Estudiantes ficticios</span>
    </section>
  );
}
export function BenefitsSection() {
  return (
    <section className="section ivory">
      <div className="container benefits-layout">
        <div>
          <Eyebrow>UN COMPAÑERO EN CADA PASO</Eyebrow>
          <h2>
            Tu grupo, tu destino.
            <br />
            Nuestra pasión por viajar.
          </h2>
          <p>
            Desde Arequipa, acompañamos a las instituciones a convertir sus ideas en experiencias
            turísticas compartidas.
          </p>
          <Link to="/paseos-escolares" className="text-link">
            Conoce los paseos escolares <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="benefits-grid">
          {[
            {
              icon: MapPin,
              title: "Raíz arequipeña",
              text: "Una propuesta de turismo que nace en nuestra ciudad.",
            },
            {
              icon: Users,
              title: "Pensado para tu grupo",
              text: "Destinos y fechas según lo que buscan compartir.",
            },
            {
              icon: Compass,
              title: "Asesoramiento cercano",
              text: "Orientación para planificar el viaje y sus detalles.",
            },
            {
              icon: Footprints,
              title: "Experiencias turísticas",
              text: "Cultura, naturaleza y momentos para recordar.",
            },
          ].map((b) => (
            <article key={b.title}>
              <b.icon size={25} />
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function GallerySection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>LA MEJOR PARTE ES COMPARTIRLO</Eyebrow>
            <h2>Momentos que se quedan.</h2>
            <p>El paisaje cambia. Los recuerdos nos acompañan.</p>
          </div>
          <span className="gallery-label">
            <Check size={15} /> Fotografía real autorizada por Waiky
          </span>
        </div>
        <div className="gallery-grid">
          <figure>
            <img
              src={images.realExperience}
              alt="Grupo de excursionistas en una experiencia de Waiky, foto autorizada"
              loading="lazy"
              width="1118"
              height="768"
            />
            <figcaption>Explorar en buena compañía · Fotografía de Waiky</figcaption>
          </figure>
          <figure>
            <img
              src={images.cuscoExperience}
              alt="Estudiantes ficticios en una visita cultural; imagen ilustrativa generada"
              loading="lazy"
              width="1472"
              height="1104"
            />
            <figcaption>Un viaje para recordar · Imagen ilustrativa con IA</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
