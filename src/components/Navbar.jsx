import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const WHATSAPP_URL =
  'https://wa.me/923092792622?text=Hi%20Sitely,%20I%20would%20like%20to%20ask%20about%20your%20digital%20services%20for%20my%20business.';

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY >= 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`header border-4 border-primary border-top position-fixed start-0 top-0 w-100${
        isSticky ? ' fixed-header' : ''
      }`}
    >
      <div className="container">
        <div className="header-wrapper d-flex align-items-center justify-content-between">
          <div className="logo">
            <Link to="/" className="logo-white">
              <img
                src="/assets/images/logos/logo-white.svg"
                alt="Sitely Digital Studio"
                className="img-fluid"
                style={{ height: '32px' }}
              />
            </Link>
            <Link to="/" className="logo-dark">
              <img
                src="/assets/images/logos/logo-dark.svg"
                alt="Sitely Digital Studio"
                className="img-fluid"
                style={{ height: '32px' }}
              />
            </Link>
          </div>

          <div className="d-flex align-items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-4 py-2 d-none d-sm-inline-flex align-items-center gap-2 rounded-pill fw-bold"
              style={{ fontSize: '14px' }}
            >
              <iconify-icon icon="lucide:message-circle" className="fs-6"></iconify-icon>
              <span>WhatsApp Us</span>
            </a>

            <div className="btn-group position-relative" ref={menuRef}>
              <button
                className="btn btn-secondary toggle-menu round-45 p-2 d-flex align-items-center justify-content-center bg-white rounded-circle"
                type="button"
                aria-expanded={menuOpen}
                aria-label="Toggle navigation menu"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <iconify-icon
                  icon="tabler:menu-4"
                  className="menu-icon fs-8 text-dark"
                ></iconify-icon>
              </button>

              {menuOpen && (
                <ul
                  className="dropdown-menu dropdown-menu-end p-6 show"
                  style={{ position: 'absolute', right: 0, top: '100%', marginTop: '8px' }}
                >
                  <div className="d-flex flex-column gap-6">
                    <div className="hstack justify-content-between border-bottom pb-6">
                      <p className="mb-0 fs-5 text-dark fw-semibold">Menu</p>
                      <button
                        type="button"
                        className="btn-close opacity-75"
                        aria-label="Close"
                        onClick={() => setMenuOpen(false)}
                      ></button>
                    </div>
                    <div className="d-flex flex-column gap-3">
                      <ul className="header-menu list-unstyled mb-0 d-flex flex-column gap-2">
                        <li className="header-item">
                          <Link
                            to="/"
                            className="header-link hstack gap-2 fs-7 fw-bold text-dark"
                          >
                            <img
                              src="/assets/images/svgs/secondary-leaf.svg"
                              alt=""
                              width="20"
                              height="20"
                              className="img-fluid animate-spin"
                            />
                            Home
                          </Link>
                        </li>
                        <li className="header-item">
                          <Link
                            to="/#services"
                            className="header-link hstack gap-2 fs-7 fw-bold text-dark"
                          >
                            <img
                              src="/assets/images/svgs/secondary-leaf.svg"
                              alt=""
                              width="20"
                              height="20"
                              className="img-fluid animate-spin"
                            />
                            Services
                          </Link>
                        </li>
                        <li className="header-item">
                          <Link
                            to="/projects"
                            className="header-link hstack gap-2 fs-7 fw-bold text-dark"
                          >
                            <img
                              src="/assets/images/svgs/secondary-leaf.svg"
                              alt=""
                              width="20"
                              height="20"
                              className="img-fluid animate-spin"
                            />
                            Work
                          </Link>
                        </li>
                        <li className="header-item">
                          <Link
                            to="/about"
                            className="header-link hstack gap-2 fs-7 fw-bold text-dark"
                          >
                            <img
                              src="/assets/images/svgs/secondary-leaf.svg"
                              alt=""
                              width="20"
                              height="20"
                              className="img-fluid animate-spin"
                            />
                            About
                          </Link>
                        </li>
                        <li className="header-item">
                          <Link
                            to="/contact"
                            className="header-link hstack gap-2 fs-7 fw-bold text-dark"
                          >
                            <img
                              src="/assets/images/svgs/secondary-leaf.svg"
                              alt=""
                              width="20"
                              height="20"
                              className="img-fluid animate-spin"
                            />
                            Contact
                          </Link>
                        </li>
                      </ul>
                      <div className="hstack gap-3 mt-2">
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary text-white fs-6 w-100 justify-content-center py-2"
                        >
                          WhatsApp Us
                        </a>
                      </div>
                    </div>
                    <div className="d-flex flex-column gap-1">
                      <a
                        className="text-dark fw-semibold"
                        href="mailto:sitelydigitalstudio@gmail.com"
                      >
                        sitelydigitalstudio@gmail.com
                      </a>
                      <a
                        className="fs-8 text-dark fw-bold"
                        href="https://www.facebook.com/sitelypk"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        facebook.com/sitelypk
                      </a>
                    </div>
                  </div>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
