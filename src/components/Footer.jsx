import { Link } from 'react-router-dom';
import { Globe, MessageCircle, MapPin, Mail, Phone, ArrowRight } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact Us', path: '/contact' },
];

const OFFICIAL_SERVICES = [
  { label: 'Website Design & Development', path: '/services/website-design-development' },
  { label: 'E-commerce Website Development', path: '/services/ecommerce-website-development' },
  { label: 'Mobile App Development', path: '/services/mobile-application-development' },
  { label: 'Social Media Management', path: '/services/social-media-management' },
  { label: 'Graphic Design & Branding', path: '/services/graphic-design-branding' },
];

export default function Footer() {
  return (
    <footer className="sitely-footer pt-5 pb-4 position-relative overflow-hidden">
      <div className="container pt-2">
        {/* Top Studio CTA Strip */}
        <div
          className="rounded-4 p-4 p-md-5 mb-5 d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4"
          style={{
            background: 'linear-gradient(135deg, #162344 0%, #101A33 100%)',
            border: '1px solid rgba(240, 100, 73, 0.35)',
            boxShadow: '0 20px 44px rgba(0, 0, 0, 0.25)',
          }}
        >
          <div>
            <span className="sitely-pill-badge sitely-pill-badge-dark mb-2">
              Let’s Build Together
            </span>
            <h2 className="h3 fw-bold text-white mb-0">
              Have a website, store, or mobile app in mind?
            </h2>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-3 flex-shrink-0">
            <Link to="/contact" className="sitely-btn-primary">
              <span>Start a Project</span>
              <ArrowRight size={17} />
            </Link>
            <a
              href="https://wa.me/923092792622"
              target="_blank"
              rel="noopener noreferrer"
              className="sitely-btn-glass"
            >
              <MessageCircle size={17} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Main 4-Column Studio Grid */}
        <div
          className="row g-4 g-lg-5 pb-5 border-bottom"
          style={{ borderColor: 'rgba(255,255,255,0.1)' }}
        >
          {/* Col 1: Brand */}
          <div className="col-12 col-md-6 col-lg-4">
            <Link to="/" className="d-inline-block mb-3">
              <img
                src="/assets/images/logos/logo-white.svg"
                alt="Sitely Digital Studio"
                width="140"
                height="34"
              />
            </Link>
            <p
              className="mb-4"
              style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, fontSize: '0.9375rem' }}
            >
              A Karachi-based digital studio crafting responsive websites, e-commerce storefronts,
              mobile apps, social media management, and brand identity systems.
            </p>
            <div className="d-flex align-items-center gap-3">
              <a
                href="https://www.facebook.com/sitelypk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sitely Digital Studio Facebook"
                className="sitely-social-btn"
              >
                <Globe size={18} />
              </a>
              <a
                href="https://wa.me/923092792622"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sitely Digital Studio WhatsApp"
                className="sitely-social-btn"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="col-6 col-md-6 col-lg-2">
            <h2 className="h6 text-white fw-bold mb-3">Quick Links</h2>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="sitely-footer-link sitely-footer-arrow-link d-inline-flex align-items-center gap-1"
                  >
                    <ArrowRight size={13} className="footer-link-arrow" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our 5 Official Services */}
          <div className="col-6 col-md-6 col-lg-3">
            <h2 className="h6 text-white fw-bold mb-3">Our Services</h2>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {OFFICIAL_SERVICES.map((service) => (
                <li key={service.path}>
                  <Link to={service.path} className="sitely-footer-link">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Studio Contact */}
          <div className="col-12 col-md-6 col-lg-3">
            <h2 className="h6 text-white fw-bold mb-3">Contact Info</h2>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0" style={{ fontSize: '0.9375rem' }}>
              <li className="d-flex align-items-start gap-2">
                <MapPin size={18} color="#F06449" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>Karachi, Pakistan</span>
              </li>
              <li className="d-flex align-items-start gap-2">
                <Mail size={18} color="#F06449" style={{ flexShrink: 0, marginTop: '3px' }} />
                <a href="mailto:sitelydigitalstudio@gmail.com" className="sitely-footer-link text-break">
                  sitelydigitalstudio@gmail.com
                </a>
              </li>
              <li className="d-flex align-items-start gap-2">
                <Phone size={18} color="#F06449" style={{ flexShrink: 0, marginTop: '3px' }} />
                <a
                  href="https://wa.me/923092792622"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sitely-footer-link"
                >
                  +92 309 2792622
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Subtle Background Watermark */}
        <div
          className="text-center fw-bold text-uppercase user-select-none py-2 d-none d-md-block"
          aria-hidden="true"
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            letterSpacing: '0.06em',
            color: 'rgba(255, 255, 255, 0.03)',
            lineHeight: 1,
            pointerEvents: 'none',
          }}
        >
          SITELY DIGITAL STUDIO
        </div>

        {/* Copyright Bar */}
        <div className="pt-3 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 text-center text-sm-start">
          <p className="mb-0" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)' }}>
            © 2026 Sitely Digital Studio. All rights reserved.
          </p>
          <p className="mb-0" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)' }}>
            Karachi, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
