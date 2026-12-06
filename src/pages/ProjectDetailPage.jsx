import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="py-12 bg-light-gray min-vh-100 d-flex align-items-center">
        <div className="container text-center">
          <h1 className="mb-3 fw-bold text-dark">Project Not Found</h1>
          <p className="mb-5 text-dark text-opacity-75 fs-5">
            The requested studio demonstration could not be found.
          </p>
          <Link to="/projects" className="btn btn-primary text-white rounded-pill px-5 py-3 fw-bold">
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="banner-section banner-inner-section position-relative overflow-hidden d-flex align-items-end bg-dark">
        <div className="container position-relative z-1 py-5 py-lg-8">
          <div className="d-flex flex-column gap-4 pb-5 pb-xl-8">
            <div className="d-flex flex-wrap align-items-center gap-3">
              <span className="badge rounded-pill bg-white bg-opacity-10 text-white px-3 py-2 fw-medium">
                {project.category}
              </span>
              <span
                className="badge rounded-pill px-3 py-2 fw-semibold"
                style={{ backgroundColor: '#F06449', color: '#FFFFFF' }}
              >
                {project.typeBadge}
              </span>
            </div>
            <div>
              <h1 className="mb-2 fs-15 text-white lh-1">{project.title}</h1>
              <p className="mb-0 text-white text-opacity-85 fs-6">{project.subtitle}</p>
            </div>
            <div className="d-flex flex-wrap gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary text-white rounded-pill px-5 py-3 fw-bold d-inline-flex align-items-center gap-2"
                >
                  <span>Launch Live Demo &#8599;</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light rounded-pill px-5 py-3 fw-semibold d-inline-flex align-items-center gap-2"
                >
                  <iconify-icon icon="lucide:github" className="fs-5"></iconify-icon>
                  <span>Source Repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="project-detail py-5 py-lg-11 py-xl-12 bg-white">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="d-flex flex-column gap-6">
                <div className="rounded-4 overflow-hidden shadow-sm">
                  <img
                    src={project.banner}
                    alt={`${project.title} — ${project.subtitle}`}
                    className="img-fluid w-100"
                  />
                </div>

                <div>
                  <span className="badge bg-light-gray text-dark border px-3 py-2 rounded-pill mb-3">
                    {project.typeBadge} — Studio Demonstration
                  </span>
                  <h2 className="mb-3 fw-bold text-dark">Overview</h2>
                  <p className="fs-5 text-dark text-opacity-85 lh-lg mb-0">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h3 className="mb-4 fw-bold text-dark">Key Features</h3>
                  <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                    {project.features.map((feature) => (
                      <li key={feature} className="d-flex align-items-start gap-3">
                        <iconify-icon
                          icon="lucide:check-circle-2"
                          className="fs-6 text-primary flex-shrink-0 mt-1"
                        ></iconify-icon>
                        <span className="fs-5 text-dark">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.hasScreenshots && (
                  <div className="pt-4">
                    <h3 className="mb-4 fw-bold text-dark">App Screenshots Showcase</h3>
                    {project.screenshots && project.screenshots.length > 0 ? (
                      <div className="row g-4">
                        {project.screenshots.map((src, idx) => (
                          <div key={idx} className="col-6 col-md-4">
                            <div className="border rounded-4 overflow-hidden shadow-sm bg-light-gray p-2">
                              <img
                                src={src}
                                alt={`${project.title} screenshot ${idx + 1}`}
                                className="img-fluid rounded-3 w-100"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div
                        className="p-6 rounded-4 border text-center d-flex flex-column align-items-center justify-content-center gap-3"
                        style={{ backgroundColor: '#F7F8FC', minHeight: '260px' }}
                      >
                        <iconify-icon
                          icon="lucide:smartphone"
                          className="fs-11 text-primary"
                        ></iconify-icon>
                        <h4 className="mb-0 fw-bold text-dark">
                          Mobile App Screenshots — Coming Soon
                        </h4>
                        <p className="mb-0 text-dark text-opacity-75 fs-4" style={{ maxWidth: '480px' }}>
                          High-resolution Android app screenshots for {project.title} are being
                          prepared for this mobile-frame gallery.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="p-5 rounded-4 bg-light-gray border d-flex flex-column gap-4">
                <h4 className="mb-0 fw-bold text-dark">Project Specifications</h4>
                <div className="border-top pt-3">
                  <p className="mb-1 text-dark text-opacity-60 fs-3">Platform</p>
                  <p className="mb-0 fw-semibold text-dark fs-5">{project.platform}</p>
                </div>
                <div className="border-top pt-3">
                  <p className="mb-1 text-dark text-opacity-60 fs-3">Category</p>
                  <p className="mb-0 fw-semibold text-dark fs-5">{project.category}</p>
                </div>
                <div className="border-top pt-3">
                  <p className="mb-2 text-dark text-opacity-60 fs-3">Technology Stack</p>
                  <div className="d-flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="badge bg-white text-dark border px-3 py-2 rounded-2 fw-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-top pt-4">
                  <Link
                    to="/projects"
                    className="btn btn-outline-dark w-100 rounded-pill py-2 fw-semibold"
                  >
                    Back to All Projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
