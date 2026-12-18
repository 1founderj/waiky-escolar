import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  Menu,
  X,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Compass,
} from "lucide-react";
import logo from "@/assets/logo-waiky.png";
import { navigation, whatsappUrl } from "@/lib/tourism";
export function WaikyHeader() {
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setHydrated(true);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <MapPin size={12} /> Aventura con raíz andina, desde Arequipa
          </span>
          <a href="tel:+5154215514">
            <Phone size={12} /> (054) 215514
          </a>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Waiky Adventours, inicio">
            <img
              src={logo}
              alt="Waiky Adventours — Agencia de Viajes y Turismo"
              width="220"
              height="88"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Navegación principal">
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "active" }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link to="/contacto" className="button small header-quote">
            Cotiza tu paseo <ArrowUpRight size={16} />
          </Link>
          <button
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            data-hydrated={hydrated}
          >
            <>{open ? <X /> : <Menu />}</>
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Navegación móvil">
            {navigation.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
            <Link to="/contacto">Contacto y cotización</Link>
          </nav>
        )}
      </header>
    </>
  );
}
export function WaikyFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand">
              <img src={logo} alt="Waiky Adventours" width="220" height="88" />
            </div>
            <p>
              Aventura con raíz andina.
              <br />
              Viajes que se convierten en recuerdos.
            </p>
            <div className="socials">
              <a
                href="https://www.instagram.com/waiky_adventoursaqp/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram de Waiky"
              >
                <Instagram size={19} />
              </a>
              <a
                href="https://www.facebook.com/waikyadventoursadvisor/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook de Waiky"
              >
                f
              </a>
              <a
                href="https://www.tiktok.com/@waiky_adventours"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok de Waiky"
              >
                ♪
              </a>
            </div>
          </div>
          <div>
            <h3>Descubre con Waiky</h3>
            <Link to="/paseos-escolares">Paseos escolares</Link>
            <Link to="/destinos">Nuestros destinos</Link>
            <Link to="/excursiones">Excursiones y experiencias</Link>
            <Link to="/viajes-de-promocion">Viajes de promoción</Link>
          </div>
          <div>
            <h3>Planifica tu aventura</h3>
            <Link to="/organizacion-del-viaje">Organización del viaje</Link>
            <Link to="/contacto">Solicitar cotización</Link>
            <Link to="/privacidad">Política de privacidad</Link>
            <Link to="/creditos">Créditos de fotografías</Link>
          </div>
          <div>
            <h3>Estamos en Arequipa</h3>
            <p>
              <MapPin size={16} /> Calle Santa Marta 101,
              <br /> Cercado, Arequipa, Perú
            </p>
            <a href="tel:+5154215514">
              <Phone size={16} /> (054) 215514
            </a>
            <a href="tel:+51959538164">+51 959538164</a>
            <a href="mailto:waikyadventours@hotmail.com" className="email-link">
              <Mail size={16} /> waikyadventours@hotmail.com
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Waiky Adventours. Todos los derechos reservados.</span>
          <span>
            <Compass size={13} /> Hecho para descubrir, compartir y recordar.
          </span>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Hablar con Waiky por WhatsApp"
        onClick={() =>
          window.__lovableEvents?.track?.("project.whatsapp_clicked", { placement: "floating" })
        }
      >
        <MessageCircle size={25} />
      </a>
    </>
  );
}
