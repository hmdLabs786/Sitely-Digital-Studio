import { MessageCircle, Phone, Mail, Globe, MapPin } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ContactForm from '../components/ContactForm';
import { SlideIn } from '../components/MotionPrimitives';

const CONTACT_ITEMS = [
  {
    Icon: MessageCircle,
    label: 'WhatsApp',
    value: '+92 309 2792622',
    href: 'https://wa.me/923092792622',
    external: true,
  },
  {
    Icon: Phone,
    label: 'Phone',
    value: '+92 309 2792622',
    href: 'tel:+923092792622',
    external: false,
  },
  {
    Icon: Mail,
    label: 'Email',
    value: 'sitelydigitalstudio@gmail.com',
    href: 'mailto:sitelydigitalstudio@gmail.com',
    external: false,
  },
  {
    Icon: Globe,
    label: 'Facebook',
    value: 'facebook.com/sitelypk',
    href: 'https://www.facebook.com/sitelypk',
    external: true,
  },
  {
    Icon: MapPin,
    label: 'Location',
    value: 'Karachi, Pakistan',
    href: null,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        badge="Get in Touch"
        breadcrumb="Contact"
        title="Let’s Talk About Your Business Project"
        subtitle="Connect directly with our Karachi studio on WhatsApp, phone, or email for honest advice, clear scope, and practical guidance."
      />

      <section className="sitely-section sitely-section-cloud">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-stretch">
            <div className="col-12 col-lg-5">
              <SlideIn direction="left" className="d-flex flex-column gap-3 h-100">
                <div className="sitely-card p-4">
                  <span className="sitely-pill-badge sitely-pill-badge-navy mb-2">
                    Direct Channels
                  </span>
                  <h2 className="h4 fw-bold mb-2" style={{ color: '#101A33' }}>
                    Reach Sitely Digital Studio
                  </h2>
                  <p className="small mb-0" style={{ color: '#4B5563', lineHeight: 1.65 }}>
                    Prefer a quick chat? Message us on WhatsApp or send an email with your project
                    requirements.
                  </p>
                </div>

                {CONTACT_ITEMS.map(({ Icon, label, value, href, external }) => (
                  <div key={label} className="sitely-card p-3 px-4">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                        style={{
                          width: '44px',
                          height: '44px',
                          backgroundColor: '#F7F8FC',
                          border: '1px solid #E5E7EB',
                          color: '#F06449',
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <div className="small fw-semibold" style={{ color: '#4B5563' }}>
                          {label}
                        </div>
                        {href ? (
                          <a
                            href={href}
                            target={external ? '_blank' : undefined}
                            rel={external ? 'noopener noreferrer' : undefined}
                            className="fw-bold text-decoration-none text-break"
                            style={{ color: '#101A33' }}
                          >
                            {value}
                          </a>
                        ) : (
                          <div className="fw-bold" style={{ color: '#101A33' }}>
                            {value}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </SlideIn>
            </div>

            <div className="col-12 col-lg-7">
              <SlideIn direction="right" className="h-100">
                <div className="sitely-card p-4 p-md-5 h-100">
                  <h2 className="h4 fw-bold mb-1" style={{ color: '#101A33' }}>
                    Request a Project Quote
                  </h2>
                  <p className="small mb-4" style={{ color: '#4B5563' }}>
                    Select one of our 5 official services and tell us about your business goals.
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
