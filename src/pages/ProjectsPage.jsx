import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'web') return project.platform === 'Web Application';
    if (filter === 'mobile') return project.platform !== 'Web Application';
    return true;
  });

  const webCount = PROJECTS.filter((p) => p.platform === 'Web Application').length;
  const mobileCount = PROJECTS.filter((p) => p.platform !== 'Web Application').length;

  return (
    <>
      <section className="banner-section banner-inner-section position-relative overflow-hidden d-flex align-items-end bg-dark">
        <div className="container position-relative z-1 py-5 py-lg-8">
          <div className="d-flex flex-column gap-4 pb-5 pb-xl-8">
            <div className="row align-items-center">
              <div className="col-xl-8">
                <div className="d-flex align-items-center gap-4">
                  <img
                    alt=""
                    className="img-fluid animate-spin"
                    height="36"
                    width="36"
                    src="/assets/images/svgs/primary-leaf.svg"
                  />
                  <p className="mb-0 text-white fs-5 text-opacity-85">
                    Studio Portfolio — Interactive Demos &amp; Prototypes
                  </p>
                </div>
              </div>
            </div>
            <div className="d-flex align-items-end gap-3">
              <h1 className="mb-0 fs-16 text-white lh-1">Projects</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="project py-5 py-lg-11 py-xl-12">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-4 mb-8">
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`btn rounded-pill px-4 py-2 fw-semibold ${
                  filter === 'all' ? 'btn-primary text-white' : 'btn-outline-dark'
                }`}
              >
                All ({PROJECTS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('web')}
                className={`btn rounded-pill px-4 py-2 fw-semibold ${
                  filter === 'web' ? 'btn-primary text-white' : 'btn-outline-dark'
                }`}
              >
                Web Applications ({webCount})
              </button>
              <button
                type="button"
                onClick={() => setFilter('mobile')}
                className={`btn rounded-pill px-4 py-2 fw-semibold ${
                  filter === 'mobile' ? 'btn-primary text-white' : 'btn-outline-dark'
                }`}
              >
                Mobile App ({mobileCount})
              </button>
            </div>
          </div>

          <div className="row g-5">
            {filteredProjects.map((project) => (
              <div key={project.slug} className="col-12 col-lg-6 mb-4">
                <div className="portfolio d-flex flex-column gap-4 h-100">
                  <div className="portfolio-img position-relative overflow-hidden rounded-4 shadow-sm">
                    <img
                      src={project.banner}
                      alt={`${project.title} — ${project.subtitle}`}
                      className="img-fluid w-100"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="portfolio-overlay">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="position-absolute top-50 start-50 translate-middle bg-primary round-64 rounded-circle hstack justify-content-center text-decoration-none"
                          aria-label={`Launch ${project.title} Live Demo`}
                        >
                          <iconify-icon icon="lucide:arrow-up-right" className="fs-8 text-white"></iconify-icon>
                        </a>
                      ) : (
                        <Link
                          to={`/projects/${project.slug}`}
                          className="position-absolute top-50 start-50 translate-middle bg-primary round-64 rounded-circle hstack justify-content-center text-decoration-none"
                          aria-label={`View ${project.title} Details`}
                        >
                          <iconify-icon icon="lucide:arrow-up-right" className="fs-8 text-white"></iconify-icon>
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="portfolio-details d-flex flex-column gap-3 flex-grow-1">
                    <div className="hstack gap-2 flex-wrap">
                      <span className="badge border bg-white text-dark">{project.category}</span>
                      <span className="badge border border-primary bg-white text-primary">
                        {project.typeBadge}
                      </span>
                    </div>
                    <h3 className="mb-0 text-dark fw-bold">
                      {project.title} — {project.subtitle}
                    </h3>
                    <p className="mb-0 text-dark opacity-85 fs-4">{project.summary}</p>
                    <div className="d-flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="badge bg-light-gray text-dark fw-medium px-3 py-2 rounded-2"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-3 mt-auto pt-2">
                      {project.liveUrl ? (
                        <>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary text-white rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                          >
                            <span>Live Demo &#8599;</span>
                          </a>
                          <Link
                            to={`/projects/${project.slug}`}
                            className="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold"
                          >
                            Project Details &rarr;
                          </Link>
                        </>
                      ) : (
                        <Link
                          to={`/projects/${project.slug}`}
                          className="btn btn-primary text-white rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                        >
                          <span>View App Screenshots &amp; Details &rarr;</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
