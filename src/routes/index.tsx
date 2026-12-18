import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Compass, MapPin, Users, Mountain } from "lucide-react";
import { images, pageHead } from "@/lib/tourism";
import {
  DestinationSection,
  ExperienceSection,
  ProcessSection,
  CtaSection,
  FaqSection,
  BenefitsSection,
  GallerySection,
} from "@/components/tourism-sections";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Paseos escolares en Arequipa",
      "Organiza paseos escolares, excursiones y viajes de promoción con Waiky Adventours. Descubre destinos y solicita una cotización para tu colegio.",
    ),
  component: Home,
});
function Home() {
  return (
    <main id="main-content">
      <section className="home-hero">
        <img
          className="hero-image"
          src={images.hero}
          alt="Estudiantes ficticios compartiendo una excursión en un paisaje andino; imagen ilustrativa"
          fetchPriority="high"
          width="1792"
          height="1008"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="hero-eyebrow">
            <Compass size={16} /> PASEOS ESCOLARES · WAIKY ADVENTOURS
          </span>
          <h1>
            Su próximo
            <br />
            gran paseo
            <br />
            <em>comienza aquí.</em>
          </h1>
          <p>
            Descubran nuevos destinos. Compartan aventuras. <br />
            Creen recuerdos que duren toda la vida.
          </p>
          <div className="hero-actions">
            <Link to="/destinos" className="button">
              Explorar destinos <ArrowUpRight size={18} />
            </Link>
            <Link to="/contacto" className="hero-secondary">
              Organizar mi paseo <ArrowRight size={18} />
            </Link>
          </div>
          <div className="hero-bottom">
            <span>
              <MapPin size={14} /> Desde Arequipa, hacia nuevas experiencias
            </span>
            <span className="hero-picture-note">Imagen ilustrativa · Estudiantes ficticios</span>
          </div>
        </div>
        <div className="hero-vertical">DESCUBRE · COMPARTE · RECUERDA</div>
      </section>
      <div className="intro-strip">
        <div className="container intro-strip-inner">
          <span>
            <Mountain /> Aventura con raíz andina
          </span>
          <i />
          <span>
            <Users /> Experiencias para tu grupo
          </span>
          <i />
          <span>
            <Compass /> Planificación personalizada
          </span>
          <i />
          <span>
            <MapPin /> Arequipa y destinos del Perú
          </span>
        </div>
      </div>
      <DestinationSection />
      <ExperienceSection />
      <ProcessSection />
      <BenefitsSection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
