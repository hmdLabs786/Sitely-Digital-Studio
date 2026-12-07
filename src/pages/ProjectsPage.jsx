import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import PageBanner from '../components/PageBanner';
import { SlideIn, ImageReveal, TiltCard } from '../components/MotionPrimitives';

export default function ProjectsPage() {
  return (
    <div>
      <PageBanner
        badge="Portfolio"
        breadcrumb="Projects"
        title="Web & Mobile Applications Built for Real Workflows"
        subtitle="Explore our interactive web demos, restaurant ordering systems, studio booking dashboards, and mobile app prototypes."
        showCtas
      />

      <section className="sitely-section sitely-section-cloud">
        <div className="container">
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
                      <h2 className="h4 fw-bold mb-0" style={{ color: '#101A33' }}>
                        {project.title}
                      </h2>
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

                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 rounded-2 small fw-medium"
                          style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #E5E7EB',
                            color: '#101A33',
                            fontSize: '0.75rem',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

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
    </div>
  );
}
