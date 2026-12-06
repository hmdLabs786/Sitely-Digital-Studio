import { Link } from 'react-router-dom';

const WHATSAPP_URL =
  'https://wa.me/923092792622?text=Hi%20Sitely,%20I%20would%20like%20to%20ask%20about%20your%20digital%20services%20for%20my%20business.';

export default function Footer() {
  return (
    <footer className="footer bg-dark py-5 py-lg-11 py-xl-12">
      <div className="container">
        <div className="row">
          <div className="col-xl-5 mb-8 mb-xl-0">
            <div className="d-flex flex-column gap-8 pe-xl-5">
              <div className="mb-2">
                <Link to="/">
                  <img
                    src="/assets/images/logos/logo-white.svg"
                    alt="Sitely Digital Studio"
                    className="img-fluid"
                    style={{ height: '32px' }}
                  />
                </Link>
              </div>
              <h2 className="mb-0 text-white">Build something that works for your business.</h2>
              <div className="d-flex flex-column gap-2">
                <a
                  href="mailto:sitelydigitalstudio@gmail.com"
                  className="link-hover hstack gap-3 text-white fs-5"
                >
                  <iconify-icon icon="lucide:mail" className="fs-7 text-primary"></iconify-icon>
                  sitelydigitalstudio@gmail.com
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-hover hstack gap-3 text-white fs-5"
                >
                  <iconify-icon icon="lucide:message-circle" className="fs-7 text-primary"></iconify-icon>
                  +92 309 2792622 (WhatsApp)
                </a>
                <a
                  href="https://www.facebook.com/sitelypk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-hover hstack gap-3 text-white fs-5"
                >
                  <iconify-icon icon="lucide:facebook" className="fs-7 text-primary"></iconify-icon>
                  facebook.com/sitelypk
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-xl-2 mb-8 mb-xl-0">
            <ul className="footer-menu list-unstyled mb-0 d-flex flex-column gap-2">
              <li>
                <Link className="link-hover fs-5 text-white" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="link-hover fs-5 text-white" to="/#services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="link-hover fs-5 text-white" to="/projects">
                  Work
                </Link>
              </li>
              <li>
                <Link className="link-hover fs-5 text-white" to="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="link-hover fs-5 text-white" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-4 col-xl-2 mb-8 mb-xl-0">
            <ul className="footer-menu list-unstyled mb-0 d-flex flex-column gap-2">
              <li>
                <span className="fs-5 text-white text-opacity-70">Karachi, Pakistan</span>
              </li>
              <li>
                <span className="fs-5 text-white text-opacity-70">Digital Studio</span>
              </li>
              <li>
                <span className="fs-5 text-white text-opacity-70">Direct Consultation</span>
              </li>
            </ul>
          </div>
          <div className="col-md-4 col-xl-3 mb-8 mb-xl-0">
            <p className="mb-0 text-white text-opacity-70 text-md-end">
              &copy; Sitely Digital Studio 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
