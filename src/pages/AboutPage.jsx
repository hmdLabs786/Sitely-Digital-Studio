import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { SlideIn } from '../components/MotionPrimitives';

const OFFICIAL_SERVICES = [
  {
    num: '01',
    title: 'Website Design & Development',
    path: '/services/website-design-development',
    description: 'Responsive business websites built for clarity, speed, and mobile usability.',
  },
  {
    num: '02',
    title: 'E-commerce Website Development',
    path: '/services/ecommerce-website-development',
    description: 'Online storefronts with structured catalogs, cart flows, and WhatsApp or gateway checkout.',
  },
  {
    num: '03',
    title: 'Mobile App Development',
    path: '/services/mobile-application-development',
    description: 'Cross-platform Android and iOS applications engineered with clean, reliable interfaces.',
  },
  {
    num: '04',
    title: 'Social Media Management',
    path: '/services/social-media-management',
    description: 'Consistent content planning, branded visuals, and active page management.',
  },
  {
    num: '05',
    title: 'Graphic Design & Branding',
    path: '/services/graphic-design-branding',
    description: 'Logos, brand guidelines, and marketing collateral that give your business a sharp identity.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover & Scope',
    description: 'We align on your business goals, target audience, and exact deliverables before writing a line of code.',
  },
  {
    num: '02',
    title: 'Design & Build',
    description: 'We craft clean interfaces and engineer responsive components with regular progress previews.',
  },
  {
    num: '03',
    title: 'Test & Refine',
    description: 'Every page and workflow is checked across mobile and desktop viewports for speed and usability.',
  },
  {
    num: '04',
    title: 'Launch & Support',
    description: 'We deploy your project cleanly and hand over full source code, assets, and management guidance.',
  },
];

const PRINCIPLES = [
  {
    num: '01.',
    title: 'Direct Communication',
    description: 'Speak directly with the team building your product via WhatsApp and email, with no middlemen.',
  },
  {
    num: '02.',
    title: 'Mobile Performance',
    description: 'Every layout is engineered mobile-first so visitors on any device get a fast experience.',
  },
  {
    num: '03.',
    title: 'Complete Handover',
    description: 'You retain full ownership of your source code, design files, and deployment accounts.',
  },
  {
    num: '04.',
    title: 'Fixed Milestones',
    description: 'Clear scope, transparent timelines, and structured check-ins from kickoff to launch.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageBanner
        badge="About Sitely"
        breadcrumb="About Us"
        title="Helping Businesses Build a Stronger Digital Presence"
        subtitle="A Karachi-based digital studio pairing clean modern design with reliable engineering across our five core services."
        showCtas
      />

      {/* Studio Story Split Section */}
      <section className="sitely-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-12 col-lg-6">
              <SlideIn direction="left">
                <span className="sitely-pill-badge sitely-pill-badge-navy mb-3">
                  Our Studio Approach
                </span>
                <h2
                  className="fw-bold mb-3"
                  style={{
                    color: '#101A33',
                    fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                    lineHeight: 1.18,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Practical Engineering Meets Clean Visual Design
                </h2>
                <p className="mb-3" style={{ color: '#4B5563', lineHeight: 1.7 }}>
                  Sitely Digital Studio was founded in Karachi with a straightforward goal: help
                  growing businesses launch modern websites, online stores, mobile apps, and brand
                  systems without bloated agency overhead.
                </p>
                <p className="mb-0" style={{ color: '#4B5563', lineHeight: 1.7 }}>
                  We focus on clarity, fast load times, and real-world usability, whether that means
                  building a direct WhatsApp ordering flow for a restaurant or a cross-platform
                  mobile app for retail operations.
                </p>
              </SlideIn>
            </div>

            <div className="col-12 col-lg-6">
              <SlideIn direction="right">
                <div
                  className="p-4 p-md-5 rounded-4"
                  style={{ backgroundColor: '#101A33', color: '#FFFFFF' }}
                >
                  <h3 className="h5 fw-bold mb-3" style={{ color: '#FFFFFF' }}>
                    What You Can Expect
                  </h3>
                  <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                    {[
                      'Direct WhatsApp & email access to the team',
                      'Websites and stores that look sharp on every phone',
                      'Built to win customer trust and drive daily inquiries',
                      'Full ownership of your website, store, and brand assets',
                    ].map((item) => (
                      <li key={item} className="d-flex align-items-start gap-2">
                        <CheckCircle2
                          size={18}
                          color="#F06449"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span className="fw-medium" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SlideIn>
            </div>
          </div>
        </div>
      </section>

      {/* Our Five Official Services Index */}
      <section className="sitely-section sitely-service-index">
        <div className="container">
          <SlideIn direction="up" className="mb-5">
            <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">What We Do</span>
            <h2
              className="fw-bold text-white mb-2"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', letterSpacing: '-0.02em' }}
            >
              Our Five Official Services
            </h2>
            <p className="mb-0" style={{ color: 'rgba(255, 255, 255, 0.72)', maxWidth: '580px' }}>
              Focused capabilities designed to cover your web, mobile, social, and branding needs.
            </p>
          </SlideIn>

          <SlideIn direction="up">
            {OFFICIAL_SERVICES.map((service) => (
              <Link key={service.path} to={service.path} className="sitely-service-row">
                <div className="row align-items-center g-3">
                  <div className="col-12 col-md-1">
                    <span className="sitely-service-num">{service.num}</span>
                  </div>
                  <div className="col-12 col-md-4">
                    <h3 className="sitely-service-title mb-0">{service.title}</h3>
                  </div>
                  <div className="col-12 col-md-5">
                    <p
                      className="small mb-0"
                      style={{ color: 'rgba(255, 255, 255, 0.74)', lineHeight: 1.6 }}
                    >
                      {service.description}
                    </p>
                  </div>
                  <div className="col-12 col-md-2 text-md-end">
                    <span className="sitely-service-arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </SlideIn>
        </div>
      </section>

      {/* Our 4-Step Delivery Process */}
      <section className="sitely-section">
        <div className="container">
          <SlideIn direction="up" className="mb-5">
            <span className="sitely-pill-badge sitely-pill-badge-navy mb-3">How We Work</span>
            <h2
              className="fw-bold mb-0"
              style={{ color: '#101A33', fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}
            >
              Our 4-Step Delivery Process
            </h2>
          </SlideIn>

          <SlideIn direction="up" className="border-top">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="py-4 border-bottom row align-items-center g-3"
                style={{ borderColor: '#E5E7EB' }}
              >
                <div className="col-12 col-md-1">
                  <span className="fw-bold" style={{ color: '#F06449', fontSize: '1.25rem' }}>
                    {step.num}
                  </span>
                </div>
                <div className="col-12 col-md-4">
                  <h3 className="h5 fw-bold mb-0" style={{ color: '#101A33' }}>
                    {step.title}
                  </h3>
                </div>
                <div className="col-12 col-md-7">
                  <p className="mb-0" style={{ color: '#4B5563', lineHeight: 1.65 }}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </SlideIn>
        </div>
      </section>

      {/* Core Principles Band (#0B1222) */}
      <section className="sitely-section pt-0">
        <div className="container">
          <SlideIn
            direction="up"
            className="rounded-4 p-4 p-md-5 text-white"
            style={{ backgroundColor: '#0B1222' }}
          >
            <div className="mb-4 pb-2">
              <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">
                Core Principles
              </span>
              <h2
                className="fw-bold text-white mb-0"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}
              >
                How We Partner With Every Client
              </h2>
            </div>

            <div className="row g-4">
              {PRINCIPLES.map((item) => (
                <div key={item.num} className="col-12 col-md-6 col-lg-3">
                  <div className="sitely-pillar-card position-relative">
                    <span className="sitely-watermark-num">{item.num.replace('.', '')}</span>
                    <span
                      className="d-inline-block fw-bold mb-2"
                      style={{ color: '#F06449', fontSize: '1.25rem' }}
                    >
                      {item.num}
                    </span>
                    <h3 className="h5 fw-bold text-white mb-2">{item.title}</h3>
                    <p className="mb-0 small" style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.7 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
}
