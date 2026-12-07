import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Plus, Minus, MessageCircle } from 'lucide-react';
import PageBanner from './PageBanner';
import { SlideIn } from './MotionPrimitives';

export default function ServicePageTemplate({
  badge,
  breadcrumb,
  title,
  subtitle,
  problemTitle,
  problemPoints,
  solutionTitle,
  solutionPoints,
  features,
  faqs,
  ctaTitle,
  ctaSubtitle,
}) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      <PageBanner
        badge={badge}
        breadcrumb={breadcrumb}
        title={title}
        subtitle={subtitle}
        showCtas
      />

      {/* Asymmetric Challenge vs. Sitely Engineering Approach Split */}
      <section className="sitely-section sitely-section-cloud">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-5">
              <SlideIn direction="left" className="h-100">
                <div className="p-4 p-md-5 rounded-4 bg-white border h-100" style={{ borderColor: '#E5E7EB' }}>
                  <span className="sitely-pill-badge sitely-pill-badge-navy mb-3">
                    Common Challenges
                  </span>
                  <h2 className="h4 fw-bold mb-3" style={{ color: '#101A33' }}>
                    {problemTitle}
                  </h2>
                  <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                    {problemPoints.map((pt) => (
                      <li key={pt} className="d-flex align-items-start gap-2">
                        <AlertCircle
                          size={18}
                          color="#F06449"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span style={{ color: '#4B5563', lineHeight: 1.65 }}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SlideIn>
            </div>

            <div className="col-12 col-lg-7">
              <SlideIn direction="right" className="h-100">
                <div
                  className="p-4 p-md-5 rounded-4 h-100 text-white"
                  style={{ backgroundColor: '#101A33' }}
                >
                  <span className="sitely-pill-badge sitely-pill-badge-dark mb-3">
                    Sitely Engineering Approach
                  </span>
                  <h2 className="h4 fw-bold text-white mb-3">{solutionTitle}</h2>
                  <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                    {solutionPoints.map((pt) => (
                      <li key={pt} className="d-flex align-items-start gap-2">
                        <CheckCircle2
                          size={18}
                          color="#F06449"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span style={{ color: 'rgba(255,255,255,0.86)', lineHeight: 1.65 }}>
                          {pt}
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

      {/* Numbered Scope & Deliverables Index */}
      <section className="sitely-section">
        <div className="container">
          <SlideIn direction="up" className="mb-5">
            <span className="sitely-pill-badge mb-3">What’s Included</span>
            <h2
              className="fw-bold mb-0"
              style={{ color: '#101A33', fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}
            >
              Scope &amp; Deliverables Index
            </h2>
          </SlideIn>

          <SlideIn direction="up" className="border-top">
            {features.map((feat, idx) => (
              <div
                key={feat.title}
                className="py-4 border-bottom row align-items-center g-3"
                style={{ borderColor: '#E5E7EB' }}
              >
                <div className="col-12 col-md-1">
                  <span className="fw-bold" style={{ color: '#F06449', fontSize: '1.25rem' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="col-12 col-md-4">
                  <h3 className="h5 fw-bold mb-0" style={{ color: '#101A33' }}>
                    {feat.title}
                  </h3>
                </div>
                <div className="col-12 col-md-7">
                  <p className="mb-0" style={{ color: '#4B5563', lineHeight: 1.65 }}>
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </SlideIn>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="sitely-section sitely-section-cloud">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-9">
              <SlideIn direction="up" className="text-center mb-5">
                <span className="sitely-pill-badge sitely-pill-badge-navy mb-3">FAQ</span>
                <h2
                  className="fw-bold mb-0"
                  style={{ color: '#101A33', fontSize: 'clamp(1.65rem, 3vw, 2.25rem)' }}
                >
                  Common Questions
                </h2>
              </SlideIn>

              <div className="d-flex flex-column gap-3">
                {faqs.map((faq, idx) => {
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

      {/* Bold Dark #0B1222 Bottom Consultation CTA Card */}
      <section className="sitely-section">
        <div className="container">
          <SlideIn
            direction="up"
            className="rounded-4 p-4 p-md-5 text-center text-white"
            style={{ backgroundColor: '#0B1222' }}
          >
            <h2
              className="fw-bold text-white mb-3"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}
            >
              {ctaTitle}
            </h2>
            <p
              className="mx-auto mb-4"
              style={{ color: 'rgba(255,255,255,0.78)', maxWidth: '620px', lineHeight: 1.7 }}
            >
              {ctaSubtitle}
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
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
                <span>Request a Quote</span>
              </Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
}
