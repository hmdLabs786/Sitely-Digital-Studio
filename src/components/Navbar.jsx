import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Menu,
  X,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { ScrollProgressBar } from './MotionPrimitives';

const SERVICES = [
  { label: 'Website Design & Development', path: '/services/website-design-development' },
  { label: 'E-commerce Website Development', path: '/services/ecommerce-website-development' },
  { label: 'Mobile App Development', path: '/services/mobile-application-development' },
  { label: 'Social Media Management', path: '/services/social-media-management' },
  { label: 'Graphic Design & Branding', path: '/services/graphic-design-branding' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header className="sitely-header-wrap">
      {/* Top Utility Bar (Desktop Only >= 992px, constant height) */}
      <div className="sitely-topbar d-none d-lg-block">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between gap-2">
            <div className="d-flex align-items-center gap-4">
              <a
                href="mailto:sitelydigitalstudio@gmail.com"
                className="d-inline-flex align-items-center gap-2"
              >
                <Mail size={14} />
                <span>sitelydigitalstudio@gmail.com</span>
              </a>
              <a
                href="https://wa.me/923092792622"
                target="_blank"
                rel="noopener noreferrer"
                className="d-inline-flex align-items-center gap-2"
              >
                <Phone size={14} />
                <span>+92 309 2792622</span>
              </a>
            </div>
            <div className="d-flex align-items-center gap-4">
              <span className="d-inline-flex align-items-center gap-2">
                <MapPin size={14} />
                <span>Karachi, Pakistan</span>
              </span>
              <a
                href="https://www.facebook.com/sitelypk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sitely Digital Studio on Facebook"
                className="d-inline-flex align-items-center gap-1"
              >
                <Globe size={14} />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Dark Frosted Sticky Navbar */}
      <nav className="navbar navbar-expand-lg sitely-navbar sitely-navbar-dark py-3">
        <div className="container">
          <Link to="/" className="navbar-brand d-flex align-items-center m-0 p-0">
            <img
              src="/assets/images/logos/logo-white.svg"
              alt="Sitely Digital Studio"
              width="180"
              height="46"
              className="d-block"
            />
          </Link>

          <button
            type="button"
            className="navbar-toggler border-0 shadow-none p-2 d-lg-none"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} color="#FFFFFF" /> : <Menu size={24} color="#FFFFFF" />}
          </button>

          {/* Desktop Navigation */}
          <div className="collapse navbar-collapse d-none d-lg-flex">
            <ul className="navbar-nav mx-auto gap-1 align-items-center">
              <li className="nav-item">
                <NavLink to="/" end className="nav-link sitely-nav-link">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link sitely-nav-link">
                  About
                </NavLink>
              </li>
              <li
                className="nav-item dropdown"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  className={`nav-link sitely-nav-link dropdown-toggle bg-transparent border-0 d-flex align-items-center gap-1 ${
                    isServicesActive ? 'active' : ''
                  }`}
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((prev) => !prev)}
                >
                  <span>Services</span>
                </button>
                <ul
                  className={`dropdown-menu sitely-dark-dropdown shadow-lg rounded-3 py-2 ${
                    servicesOpen ? 'show' : ''
                  }`}
                  style={{ minWidth: '280px' }}
                >
                  {SERVICES.map((service) => (
                    <li key={service.path}>
                      <NavLink
                        to={service.path}
                        className="dropdown-item py-2 px-3 fw-medium"
                        style={{ fontSize: '0.9rem' }}
                      >
                        {service.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav-item">
                <NavLink to="/projects" className="nav-link sitely-nav-link">
                  Projects
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link sitely-nav-link">
                  Contact
                </NavLink>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-3">
              <Link
                to="/contact"
                className="fw-bold text-decoration-none text-white"
                style={{ fontSize: '0.9375rem' }}
              >
                Get a Quote
              </Link>
              <a
                href="https://wa.me/923092792622"
                target="_blank"
                rel="noopener noreferrer"
                className="sitely-btn-primary py-2 px-4"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Framer Motion Mobile Drawer (< 992px) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="d-lg-none w-100 overflow-hidden"
              style={{
                backgroundColor: 'rgba(11, 18, 34, 0.98)',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div className="container py-3 d-flex flex-column gap-2">
                <NavLink to="/" end className="nav-link sitely-nav-link">
                  Home
                </NavLink>
                <NavLink to="/about" className="nav-link sitely-nav-link">
                  About
                </NavLink>
                <div>
                  <button
                    type="button"
                    className={`nav-link sitely-nav-link bg-transparent border-0 w-100 d-flex align-items-center justify-content-between ${
                      isServicesActive ? 'active' : ''
                    }`}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                  >
                    <span>Services</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ps-3 d-flex flex-column gap-1 overflow-hidden"
                      >
                        {SERVICES.map((service) => (
                          <NavLink
                            key={service.path}
                            to={service.path}
                            className="nav-link py-2 small"
                            style={{ color: 'rgba(255, 255, 255, 0.78)' }}
                          >
                            {service.label}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <NavLink to="/projects" className="nav-link sitely-nav-link">
                  Projects
                </NavLink>
                <NavLink to="/contact" className="nav-link sitely-nav-link">
                  Contact
                </NavLink>

                <div className="pt-2 mt-2 border-top d-flex flex-column gap-2" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <a
                    href="https://wa.me/923092792622"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sitely-btn-primary w-100 py-2"
                  >
                    <MessageCircle size={17} />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <ScrollProgressBar />
      </nav>
    </header>
  );
}
