import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import PageBanner from '../components/PageBanner';
import { SlideIn, ImageReveal } from '../components/MotionPrimitives';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div>
        <PageBanner
          badge="Not Found"
          breadcrumb="Projects"
          title="Project Not Found"
          subtitle="The requested project could not be found."
        />
        <section className="sitely-section text-center">
          <div className="container">
            <Link to="/projects" className="sitely-btn-primary">
              <span>Back to Projects</span>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageBanner
        badge={project.typeBadge}
        breadcrumb={project.title}
        title={project.title}
        subtitle={project.subtitle}
      />

      <section className="sitely-section sitely-section-cloud">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-8">
              <SlideIn direction="left">
                <ImageReveal
                  className="sitely-card p-3 p-md-4 mb-4"
                  style={{ backgroundColor: project.bannerBg }}
                >
                  <img
                    src={project.banner}
                    alt={project.title}
                    width="960"
                    height="540"
                    className="w-100 rounded-3 d-block"
                    style={{ aspectRatio: '16 / 9', objectFit: 'contain' }}
                  />
                </ImageReveal>

                <div className="sitely-card p-4 p-md-5 mb-4">
                  <h2 className="h4 fw-bold mb-3" style={{ color: '#101A33' }}>
                    Project Overview
                  </h2>
                  <p className="mb-4" style={{ color: '#4B5563', lineHeight: 1.75 }}>
                    {project.description}
                  </p>

                  <h3 className="h5 fw-bold mb-3" style={{ color: '#101A33' }}>
                    Key Capabilities
                  </h3>
                  <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                    {project.features.map((feat) => (
                      <li key={feat} className="d-flex align-items-start gap-2">
                        <CheckCircle2
                          size={18}
                          color="#F06449"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span style={{ color: '#111827' }}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Screenshots strictly for DukaanGo */}
                {project.hasScreenshots && project.screenshots?.length > 0 && (
                  <div className="sitely-card p-4 p-md-5">
                    <h3 className="h5 fw-bold mb-4" style={{ color: '#101A33' }}>
                      Mobile App Screens
                    </h3>
                    <div className="row g-3">
                      {project.screenshots.map((shot, idx) => (
                        <div key={shot} className="col-6 col-md-4">
                          <img
                            src={shot}
                            alt={`${project.title} screen ${idx + 1}`}
                            className="w-100 rounded-3 border"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </SlideIn>
            </div>

            <div className="col-12 col-lg-4">
              <SlideIn direction="right">
                <div className="sitely-card p-4 mb-4">
                  <h3 className="h5 fw-bold mb-3" style={{ color: '#101A33' }}>
                    Project Details
                  </h3>
                  <div className="d-flex flex-column gap-3 mb-4 small">
                    <div>
                      <div className="fw-semibold" style={{ color: '#4B5563' }}>
                        Category
                      </div>
                      <div className="fw-bold" style={{ color: '#101A33' }}>
                        {project.category}
                      </div>
                    </div>
                    <div>
                      <div className="fw-semibold" style={{ color: '#4B5563' }}>
                        Platform
                      </div>
                      <div className="fw-bold" style={{ color: '#101A33' }}>
                        {project.platform}
                      </div>
                    </div>
                    <div>
                      <div className="fw-semibold mb-2" style={{ color: '#4B5563' }}>
                        Tech Stack
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded-2 fw-medium"
                            style={{
                              backgroundColor: '#F7F8FC',
                              border: '1px solid #E5E7EB',
                              color: '#101A33',
                              fontSize: '0.75rem',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sitely-btn-primary w-100"
                      >
                        <span>Open Live Demo</span>
                        <ArrowUpRight size={17} />
                      </a>
                    )}
                    <Link to="/contact" className="sitely-btn-outline w-100">
                      <span>Request Similar Build</span>
                    </Link>
                  </div>
                </div>
              </SlideIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
