import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  Smartphone,
  ShieldCheck,
  Plus,
  Minus,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import ContactForm from '../components/ContactForm';
import { SlideIn, ImageReveal, TiltCard } from '../components/MotionPrimitives';

const MARQUEE_ITEMS = [
  'WEBSITE DESIGN & DEVELOPMENT',
  'E-COMMERCE DEVELOPMENT',
  'MOBILE APP DEVELOPMENT',
  'SOCIAL MEDIA MANAGEMENT',
  'GRAPHIC DESIGN & BRANDING',
];

const INVISIBLE_COSTS = [
  'Buyers leave in seconds when a business looks outdated or hard to reach.',
  'Customers choose competitors who appear more established online.',
  'Daily inquiries slip away when there is no 24/7 digital storefront.',
];

const SITELY_ADVANTAGES = [
  'Instant brand credibility that wins customer trust in the first 5 seconds.',
  'A 24/7 digital storefront built for how people browse on their phones.',
  'Direct WhatsApp customer inquiries with zero middlemen.',
  'Full ownership of your website, store, and brand assets.',
];

const SERVICES = [
  {
    num: '01',
    title: 'Website Design & Development',
    path: '/services/website-design-development',
    description:
      'Look established from the first click, win customer trust in 5 seconds, and capture inquiries 24/7.',
    deliverables: ['Builds Instant Trust', 'Works on Every Phone', 'Direct WhatsApp Inquiries'],
  },
  {
    num: '02',
    title: 'E-commerce Website Development',
    path: '/services/ecommerce-website-development',
    description:
      'Let customers browse and order effortlessly on WhatsApp or online without losing sales to slow manual messaging.',
    deliverables: ['Easy Product Browsing', 'Simple Cart & Ordering', 'Zero Marketplace Fees'],
  },
  {
    num: '03',
    title: 'Mobile App Development',
    path: '/services/mobile-application-development',
    description:
      'Put your brand directly on your customers’ phones for repeat orders, loyalty, and effortless shopping.',
    deliverables: ['Android & iOS Ready', 'Built for Repeat Orders', 'Smooth Customer Experience'],
  },
  {
    num: '04',
    title: 'Social Media Management',
    path: '/services/social-media-management',
    description:
      'Stay visible every day so your audience remembers your brand, not your competitors.',
    deliverables: ['Consistent Posting', 'Scroll-Stopping Visuals', 'Active Brand Presence'],
  },
  {
    num: '05',
    title: 'Graphic Design & Branding',
    path: '/services/graphic-design-branding',
    description:
      'Look premium and recognizable across every logo, post, and touchpoint so you can command higher trust.',
    deliverables: ['Memorable Logo & Identity', 'Consistent Brand Look', 'Ready-to-Use Assets'],
  },
];

const PILLARS = [
  {
    num: '01.',
    title: 'Built to Win Customers, Not Just Look Pretty',
    description:
      'Every page is structured to guide visitors toward messaging you, booking, or placing an order.',
  },
  {
    num: '02.',
    title: 'Direct Access: No Middlemen or Delays',
    description:
      'Speak directly with the team building your brand on WhatsApp and email, with no slow ticket queues.',
  },
  {
    num: '03.',
    title: 'You Own Everything: Zero Lock-In',
    description:
      'You receive full ownership of your website, store, and brand assets upon completion.',
  },
];

const FAQS = [
  {
    question: 'How long does it take to launch a business website or online store?',
    answer:
      'Most business websites are ready to launch within 1 to 2 weeks. Online stores and custom ordering systems typically take 2 to 4 weeks depending on your product catalog.',
  },
  {
    question: 'Can customers send orders directly to our WhatsApp?',
    answer:
      'Yes. We can set up your website or store so customers browse your menu or catalog, pick what they want, and send a formatted order straight to your business WhatsApp.',
  },
  {
    question: 'Do you build mobile apps for both Android and iOS?',
    answer:
      'Yes. We build mobile applications that work smoothly on both Android and iOS phones so none of your customers are left out.',
  },
  {
    question: 'Do we own our website and brand assets after launch?',
    answer:
      'Yes. Once your project is complete, you have full ownership of your website, brand files, and accounts with zero ongoing lock-in.',
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(heroScroll, [0, 1], ['0%', '18%']);

  const activeService = SERVICES[activeServiceIdx];

  return (
    <div>
      {/* Section 1: Full-Bleed Dark Animated Hero */}
      <section ref={heroRef} className="sitely-hero-full">
        <motion.video
          src="/assets/video/video.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className="sitely-hero-bg-video"
          style={{ y: videoY }}
        />
        <div className="sitely-hero-overlay" />
        <div className="sitely-hero-grid" />

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mb-3"
              >
                <span className="sitely-pill-badge sitely-pill-badge-dark">
                  KARACHI DIGITAL STUDIO • WEB, MOBILE &amp; BRANDING
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="sitely-hero-title mb-4"
              >
                Turn Your Business Into the Brand Customers{' '}
                <span className="text-gradient-coral">Trust First</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mb-4 pb-1"
                style={{
                  color: 'rgba(255, 255, 255, 0.82)',
                  fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)',
                  lineHeight: 1.7,
                  maxWidth: '680px',
                }}
              >
                Every day, people search online before deciding who to buy from. Sitely Digital
                Studio builds the websites, online stores, mobile apps, social media presence,
                and brand identities that make your business impossible to ignore.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="d-flex flex-wrap align-items-center gap-3 mb-5"
              >
                <a href="#services" className="sitely-btn-primary">
                  <span>Explore Services</span>
                  <ArrowUpRight size={18} className="btn-arrow" />
                </a>
                <Link to="/contact" className="sitely-btn-glass">
                  <span>Start a Project</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="sitely-hero-cap-bar"
              >
                <div className="row g-3 align-items-center">
                  <div className="col-12 col-md-4">
                    <div className="d-flex align-items-center gap-2 small fw-semibold text-white">
                      <ShieldCheck size={18} color="#F06449" style={{ flexShrink: 0 }} />
                      <span>Instant Brand Credibility</span>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="d-flex align-items-center gap-2 small fw-semibold text-white">
                      <Smartphone size={18} color="#F06449" style={{ flexShrink: 0 }} />
                      <span>Built for Mobile Buyers</span>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="d-flex align-items-center gap-2 small fw-semibold text-white">
                      <MessageCircle size={18} color="#F06449" style={{ flexShrink: 0 }} />
                      <span>Direct WhatsApp Inquiries</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="col-12 col-lg-6" style={{ overflow: 'visible' }}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="position-relative d-flex justify-content-center"
              >
                <div
                  className="position-absolute rounded-circle"
                  style={{
                    width: '360px',
                    height: '360px',
                    top: '10%',
                    right: '6%',
                    background:
                      'radial-gradient(circle, rgba(240,100,73,0.24) 0%, rgba(56,189,248,0.12) 55%, transparent 75%)',
                    filter: 'blur(34px)',
                    pointerEvents: 'none',
                  }}
                />
                <motion.img
                  src="/assets/images/hero-team.webp"
                  srcSet="/assets/images/hero-team-mobile.webp 640w, /assets/images/hero-team.webp 1100w"
                  sizes="(max-width: 768px) 380px, 680px"
                  alt="Sitely Digital Studio team collaborating on digital products"
                  width="1100"
                  height="821"
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="sitely-hero-team-img"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Studio Marquee Strip */}
      <div className="sitely-marquee-strip" aria-label="Sitely Core Disciplines">
        <div className="sitely-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="sitely-marquee-item">
              <span>{item}</span>
              <span aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Section 2: The Cost of Staying Invisible vs. The Sitely Advantage */}
      <section className="sitely-section sitely-section-cloud">
        <div className="container">
          <div className="row align-items-stretch g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <SlideIn direction="left" className="h-100">
                <div className="p-4 p-md-5 rounded-4 bg-white border h-100" style={{ borderColor: '#E5E7EB' }}>
                  <span className="sitely-pill-badge sitely-pill-badge-navy mb-3">
                    The Cost of Staying Invisible
                  </span>
                  <h2
                    className="fw-bold mb-4"
                    style={{
                      color: '#101A33',
                      fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
                      lineHeight: 1.18,
                    }}
                  >
                    What Your Business Loses Without a Strong Digital Presence
                  </h2>

                  <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
                    {INVISIBLE_COSTS.map((item) => (
                      <li key={item} className="d-flex align-items-start gap-2">
                        <AlertCircle
                          size={19}
                          color="#F06449"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span style={{ color: '#4B5563', lineHeight: 1.65 }}>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/about" className="sitely-btn-outline">
                    <span>About Our Studio</span>
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </SlideIn>
            </div>

            <div className="col-12 col-lg-6">
              <SlideIn direction="right" className="h-100">
                <TiltCard className="sitely-stack-showcase h-100 d-flex flex-column justify-content-between">
                  <div>
                    <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">
                      The Sitely Advantage
                    </span>
                    <h3
                      className="fw-bold text-white mb-4"
                      style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', lineHeight: 1.2 }}
                    >
                      Look Established, Win Trust, and Capture More Inquiries
                    </h3>

                    <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
                      {SITELY_ADVANTAGES.map((item) => (
                        <li key={item} className="d-flex align-items-start gap-2">
                          <CheckCircle2
                            size={19}
                            color="#F06449"
                            style={{ flexShrink: 0, marginTop: '3px' }}
                          />
                          <span style={{ color: 'rgba(255,255,255,0.88)', lineHeight: 1.65 }}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-top" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
                    <Link to="/contact" className="sitely-btn-primary w-100">
                      <span>Claim Your Free Consultation</span>
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </TiltCard>
              </SlideIn>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Service Explorer */}
      <section id="services" className="sitely-section sitely-service-index">
        <div className="container">
          <SlideIn direction="up" className="mb-5">
            <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">
              What We Do
            </span>
            <h2
              className="fw-bold text-white mb-2"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
            >
              Five Core Services Built for Business Growth
            </h2>
            <p className="mb-0" style={{ color: 'rgba(255, 255, 255, 0.72)', maxWidth: '580px' }}>
              Hover or select a service below to see how it helps your business win more customers.
            </p>
          </SlideIn>

          <div className="row g-4 g-lg-5 align-items-stretch">
            <div className="col-12 col-lg-7">
              <SlideIn direction="left">
                {SERVICES.map((service, idx) => {
                  const isActive = activeServiceIdx === idx;
                  return (
                    <div
                      key={service.path}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onClick={() => setActiveServiceIdx(idx)}
                      className="position-relative"
                      style={{ cursor: 'pointer' }}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeServiceBar"
                          className="position-absolute top-0 bottom-0 start-0"
                          style={{ width: '4px', backgroundColor: '#F06449', borderRadius: '4px' }}
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        />
                      )}
                      <Link
                        to={service.path}
                        className="sitely-service-row d-flex align-items-center justify-content-between gap-3"
                      >
                        <div className="d-flex align-items-center gap-3 gap-md-4">
                          <span className="sitely-service-num">{service.num}</span>
                          <h3 className="sitely-service-title mb-0">{service.title}</h3>
                        </div>
                        <span className="sitely-service-arrow flex-shrink-0" aria-hidden="true">
                          <ArrowUpRight size={20} />
                        </span>
                      </Link>
                    </div>
                  );
                })}
              </SlideIn>
            </div>

            <div className="col-12 col-lg-5">
              <SlideIn direction="right" className="h-100">
                <TiltCard
                  className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between"
                  style={{
                    backgroundColor: '#101A33',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <span className="sitely-watermark-num">{activeService.num}</span>
                  <div>
                    <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">
                      Service {activeService.num}
                    </span>
                    <h3 className="h3 fw-bold text-white mb-3">{activeService.title}</h3>
                    <p
                      className="mb-4"
                      style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.7 }}
                    >
                      {activeService.description}
                    </p>

                    <div className="d-flex flex-column gap-2 mb-4">
                      {activeService.deliverables.map((del) => (
                        <div key={del} className="d-flex align-items-center gap-2 small text-white">
                          <CheckCircle2 size={16} color="#F06449" style={{ flexShrink: 0 }} />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                    <Link to={activeService.path} className="sitely-btn-primary w-100">
                      <span>Explore Service</span>
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </TiltCard>
              </SlideIn>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Portfolio Showcase */}
      <section className="sitely-section sitely-section-cloud">
        <div className="container">
          <SlideIn
            direction="up"
            className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-5"
          >
            <div>
              <span className="sitely-pill-badge sitely-pill-badge-navy mb-3">
                Selected Prototypes &amp; Demos
              </span>
              <h2
                className="fw-bold mb-0"
                style={{ color: '#101A33', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                See How Our Systems Help Businesses Sell More
              </h2>
            </div>
            <Link to="/projects" className="sitely-btn-outline flex-shrink-0">
              <span>View Full Portfolio</span>
              <ArrowRight size={17} />
            </Link>
          </SlideIn>

          <div className="row g-4 g-lg-5">
            {PROJECTS.map((project, idx) => (
              <div key={project.slug} className="col-12 col-md-6 sitely-editorial-project">
                <SlideIn direction="up" delay={idx * 0.08}>
                  <TiltCard className="rounded-4">
                    <ImageReveal delay={idx * 0.08}>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="sitely-editorial-frame d-block mb-3 text-decoration-none"
                        style={{ backgroundColor: project.bannerBg }}
                      >
                        <img
                          src={project.banner}
                          alt={project.title}
                          width="960"
                          height="540"
                          loading="lazy"
                        />
                        <span className="sitely-editorial-badge">{project.typeBadge}</span>
                      </Link>
                    </ImageReveal>
                  </TiltCard>

                  <div className="px-1">
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                      <h3 className="h4 fw-bold mb-0" style={{ color: '#101A33' }}>
                        {project.title}
                      </h3>
                      <span className="small fw-semibold" style={{ color: '#4B5563' }}>
                        {project.platform}
                      </span>
                    </div>
                    <p className="small fw-semibold mb-2" style={{ color: '#F06449' }}>
                      {project.subtitle}
                    </p>
                    <p className="small mb-3" style={{ color: '#4B5563', lineHeight: 1.65 }}>
                      {project.summary}
                    </p>

                    <div className="d-flex flex-wrap align-items-center gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} live demo`}
                          className="sitely-btn-primary py-2 px-3"
                          style={{ fontSize: '0.875rem' }}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={15} className="btn-arrow" />
                        </a>
                      ) : (
                        <Link
                          to={`/projects/${project.slug}`}
                          className="sitely-btn-primary py-2 px-3"
                          style={{ fontSize: '0.875rem' }}
                        >
                          <span>App Screenshots &amp; Details</span>
                          <ArrowRight size={15} />
                        </Link>
                      )}
                      <Link
                        to={`/projects/${project.slug}`}
                        aria-label={`View ${project.title} project details`}
                        className="sitely-btn-outline py-2 px-3"
                        style={{ fontSize: '0.875rem' }}
                      >
                        <span>Project Details</span>
                      </Link>
                    </div>
                  </div>
                </SlideIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Sitely */}
      <section className="sitely-section">
        <div className="container">
          <SlideIn direction="up" className="sitely-pillars-box">
            <div className="row align-items-end mb-4 pb-2">
              <div className="col-12 col-lg-8">
                <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">
                  Why Choose Sitely
                </span>
                <h2
                  className="fw-bold text-white mb-0"
                  style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}
                >
                  Why Business Owners Choose Us Over Generic Freelancers
                </h2>
              </div>
            </div>

            <div className="row g-4">
              {PILLARS.map((pillar) => (
                <div key={pillar.num} className="col-12 col-md-4">
                  <TiltCard className="sitely-pillar-card position-relative">
                    <span className="sitely-watermark-num">{pillar.num.replace('.', '')}</span>
                    <span
                      className="d-inline-block fw-bold mb-2"
                      style={{ color: '#F06449', fontSize: '1.25rem' }}
                    >
                      {pillar.num}
                    </span>
                    <h3 className="h5 fw-bold text-white mb-2">{pillar.title}</h3>
                    <p className="mb-0 small" style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.7 }}>
                      {pillar.description}
                    </p>
                  </TiltCard>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Section 6: Interactive FAQ Accordion */}
      <section className="sitely-section sitely-section-cloud">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-9">
              <SlideIn direction="up" className="text-center mb-5">
                <span className="sitely-pill-badge sitely-pill-badge-navy mb-3">
                  Common Questions
                </span>
                <h2
                  className="fw-bold mb-2"
                  style={{ color: '#101A33', fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}
                >
                  Frequently Asked Questions
                </h2>
                <p className="mb-0" style={{ color: '#4B5563' }}>
                  Straightforward answers about timelines, WhatsApp ordering, and ownership.
                </p>
              </SlideIn>

              <div className="d-flex flex-column gap-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <SlideIn
                      key={faq.question}
                      direction="up"
                      delay={idx * 0.06}
                      className={`sitely-faq-item ${isOpen ? 'is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="sitely-faq-btn"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{faq.question}</span>
                        {isOpen ? (
                          <Minus size={20} color="#F06449" style={{ flexShrink: 0 }} />
                        ) : (
                          <Plus size={20} color="#F06449" style={{ flexShrink: 0 }} />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4" style={{ color: '#4B5563', lineHeight: 1.7 }}>
                          {faq.answer}
                        </div>
                      )}
                    </SlideIn>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Consultation & Direct Contact Section */}
      <section className="sitely-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-stretch">
            <div className="col-12 col-lg-5">
              <SlideIn direction="left" className="h-100">
                <div
                  className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between text-white"
                  style={{ backgroundColor: '#101A33' }}
                >
                  <div>
                    <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">
                      Direct Studio Contact
                    </span>
                    <h2 className="h3 fw-bold text-white mb-3">
                      Ready to Discuss Your Project?
                    </h2>
                    <p className="mb-4" style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.7 }}>
                      Reach out directly on WhatsApp or email, or send your project details using
                      the form. We respond promptly from our studio in Karachi.
                    </p>

                    <div className="d-flex flex-column gap-3 mb-4">
                      <div className="d-flex align-items-center gap-3">
                        <MapPin size={20} color="#F06449" />
                        <span>Karachi, Pakistan</span>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <Mail size={20} color="#F06449" />
                        <a
                          href="mailto:sitelydigitalstudio@gmail.com"
                          className="text-white text-decoration-none text-break"
                        >
                          sitelydigitalstudio@gmail.com
                        </a>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <Phone size={20} color="#F06449" />
                        <span>+92 309 2792622</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-top" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
                    <a
                      href="https://wa.me/923092792622"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sitely-btn-primary w-100 py-3"
                    >
                      <MessageCircle size={18} />
                      <span>Chat on WhatsApp (+92 309 2792622)</span>
                    </a>
                  </div>
                </div>
              </SlideIn>
            </div>

            <div className="col-12 col-lg-7">
              <SlideIn direction="right" className="h-100">
                <div className="sitely-card p-4 p-md-5 h-100">
                  <h3 className="h4 fw-bold mb-1" style={{ color: '#101A33' }}>
                    Request a Project Quote
                  </h3>
                  <p className="small mb-4" style={{ color: '#4B5563' }}>
                    Select one of our 5 core services and share a brief overview of what you need.
                  </p>
                  <ContactForm />
                </div>
              </SlideIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
