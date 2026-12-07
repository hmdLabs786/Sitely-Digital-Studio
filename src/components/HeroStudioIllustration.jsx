import { motion } from 'framer-motion';

export default function HeroStudioIllustration() {
  return (
    <div className="position-relative w-100 mx-auto" style={{ maxWidth: '540px', minHeight: '420px' }}>
      {/* Ambient Coral & Sky Glow */}
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '280px',
          height: '280px',
          top: '12%',
          right: '8%',
          background: 'radial-gradient(circle, rgba(240,100,73,0.22) 0%, transparent 70%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '220px',
          height: '220px',
          bottom: '8%',
          left: '6%',
          background: 'radial-gradient(circle, rgba(56,189,248,0.16) 0%, transparent 70%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Web Application Window */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-4 p-4 position-relative"
        style={{
          background: 'linear-gradient(145deg, rgba(27,39,66,0.92) 0%, rgba(16,26,51,0.96) 100%)',
          border: '1px solid rgba(255,255,255,0.14)',
          boxShadow: '0 28px 60px rgba(0,0,0,0.4)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Window Top Bar */}
        <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="d-flex align-items-center gap-2">
            <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', backgroundColor: '#F06449' }} />
            <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', backgroundColor: '#FBBF24' }} />
            <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', backgroundColor: '#38BDF8' }} />
          </div>
          <span className="small fw-semibold" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem' }}>
            sitely-studio.app
          </span>
        </div>

        {/* Analytics & UI Wireframe SVG */}
        <svg viewBox="0 0 420 230" className="w-100 d-block" role="img" aria-label="Digital Studio Architecture Illustration">
          {/* Sidebar */}
          <rect x="6" y="8" width="82" height="212" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
          <rect x="18" y="24" width="46" height="8" rx="4" fill="#F06449" />
          <rect x="18" y="48" width="56" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
          <rect x="18" y="66" width="48" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
          <rect x="18" y="84" width="52" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
          <rect x="18" y="102" width="42" height="6" rx="3" fill="rgba(255,255,255,0.18)" />

          {/* Main Chart Panel */}
          <rect x="102" y="8" width="310" height="122" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
          <rect x="118" y="22" width="90" height="8" rx="4" fill="#FFFFFF" />
          <rect x="118" y="36" width="56" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />

          {/* Bar Chart */}
          <rect x="122" y="84" width="18" height="32" rx="4" fill="rgba(56,189,248,0.45)" />
          <rect x="150" y="68" width="18" height="48" rx="4" fill="#38BDF8" />
          <rect x="178" y="76" width="18" height="40" rx="4" fill="rgba(255,255,255,0.25)" />
          <rect x="206" y="54" width="18" height="62" rx="4" fill="#F06449" />
          <rect x="234" y="64" width="18" height="52" rx="4" fill="rgba(251,191,36,0.85)" />
          <rect x="262" y="48" width="18" height="68" rx="4" fill="#F06449" />
          <rect x="290" y="60" width="18" height="56" rx="4" fill="#38BDF8" />
          <rect x="318" y="42" width="18" height="74" rx="4" fill="#FFFFFF" />

          {/* Bottom Cards */}
          <rect x="102" y="142" width="148" height="78" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
          <circle cx="126" cy="166" r="10" fill="rgba(240,100,73,0.22)" />
          <circle cx="126" cy="166" r="4" fill="#F06449" />
          <rect x="144" y="160" width="76" height="6" rx="3" fill="#FFFFFF" />
          <rect x="144" y="172" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
          <rect x="118" y="194" width="114" height="8" rx="4" fill="rgba(56,189,248,0.35)" />

          <rect x="264" y="142" width="148" height="78" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
          <circle cx="288" cy="166" r="10" fill="rgba(251,191,36,0.2)" />
          <circle cx="288" cy="166" r="4" fill="#FBBF24" />
          <rect x="306" y="160" width="76" height="6" rx="3" fill="#FFFFFF" />
          <rect x="306" y="172" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
          <rect x="280" y="194" width="114" height="8" rx="4" fill="rgba(240,100,73,0.45)" />
        </svg>
      </motion.div>

      {/* Floating E-Commerce Cart Card */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="position-absolute d-none d-sm-flex align-items-center gap-2 px-3 py-2 rounded-3"
        style={{
          top: '-14px',
          right: '16px',
          background: 'rgba(16, 26, 51, 0.92)',
          border: '1px solid rgba(240, 100, 73, 0.45)',
          boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <span
          className="rounded-circle d-inline-flex align-items-center justify-content-center"
          style={{ width: '28px', height: '28px', backgroundColor: '#F06449', color: '#FFFFFF', fontSize: '0.75rem', fontWeight: 700 }}
        >
          ✓
        </span>
        <div>
          <div className="text-white fw-bold" style={{ fontSize: '0.75rem' }}>E-Commerce &amp; POS</div>
          <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.68rem' }}>WhatsApp Checkout Ready</div>
        </div>
      </motion.div>

      {/* Floating Mobile App Frame */}
      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="position-absolute d-none d-sm-block p-2 rounded-3"
        style={{
          bottom: '-18px',
          left: '14px',
          width: '132px',
          background: 'rgba(27, 39, 66, 0.95)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          boxShadow: '0 16px 32px rgba(0,0,0,0.35)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="fw-bold text-white" style={{ fontSize: '0.68rem' }}>Mobile UI</span>
          <span className="rounded-pill px-2" style={{ backgroundColor: 'rgba(56,189,248,0.2)', color: '#38BDF8', fontSize: '0.6rem', fontWeight: 700 }}>
            iOS / Android
          </span>
        </div>
        <div className="rounded-2 p-2" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
          <div className="rounded-1 mb-1" style={{ height: '6px', width: '75%', backgroundColor: '#38BDF8' }} />
          <div className="rounded-1 mb-1" style={{ height: '5px', width: '55%', backgroundColor: 'rgba(255,255,255,0.3)' }} />
          <div className="rounded-1" style={{ height: '14px', width: '100%', backgroundColor: 'rgba(240,100,73,0.45)' }} />
        </div>
      </motion.div>
    </div>
  );
}
