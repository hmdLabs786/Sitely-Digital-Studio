import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function PageBanner({
  badge,
  breadcrumb,
  title,
  subtitle,
  showCtas = false,
}) {
  return (
    <section
      className="position-relative overflow-hidden text-white"
      style={{
        background: 'linear-gradient(135deg, #0B1222 0%, #101A33 65%, #162344 100%)',
        padding: '175px 0 85px',
      }}
    >
      <div className="sitely-hero-overlay" />
      <div className="sitely-hero-grid" />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="d-flex flex-wrap align-items-center gap-2 mb-3"
        >
          <span
            className="px-3 py-1 rounded-pill small fw-semibold"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: 'rgba(255, 255, 255, 0.85)',
            }}
          >
            <Link to="/" className="text-white text-decoration-none opacity-75">
              Home
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <span>{breadcrumb}</span>
          </span>
          {badge && <span className="sitely-pill-badge sitely-pill-badge-dark">{badge}</span>}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="fw-bold text-white mb-3"
          style={{
            fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.025em',
            maxWidth: '860px',
          }}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mb-0"
            style={{
              color: 'rgba(255, 255, 255, 0.78)',
              fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
              lineHeight: 1.7,
              maxWidth: '680px',
            }}
          >
            {subtitle}
          </motion.p>
        )}

        {showCtas && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="d-flex flex-wrap align-items-center gap-3 mt-4"
          >
            <a
              href="https://wa.me/923092792622"
              target="_blank"
              rel="noopener noreferrer"
              className="sitely-btn-primary"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Us</span>
            </a>
            <Link to="/contact" className="sitely-btn-glass">
              <span>Start a Project</span>
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
