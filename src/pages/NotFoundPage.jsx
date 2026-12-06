export default function NotFoundPage() {
  return (
    <>

<section className="bg-light-gray border-top border-primary border-4 d-flex align-items-center justify-content-center min-vh-100">
<div className="container py-5 text-center">
<div className="d-flex flex-column justify-content-center align-items-center gap-6">
<a aria-label="Sitely Digital Studio Home" className="mb-4 d-inline-block" href="/">
<img alt="Sitely Digital Studio Logo" fetchpriority="high" height="46" src="/assets/images/logos/logo-dark.svg" width="180"/>
</a>
<img alt="404" className="img-fluid mx-auto" decoding="async" loading="lazy" src="/assets/images/backgrounds/404.svg" width="480"/>
<div>
<h1 className="mb-2 text-dark fw-bold display-6">Page Not Found</h1>
<p className="text-muted fs-5 mb-0">The page you're searching for doesn't exist or has moved.</p>
</div>
<a className="btn mx-auto text-decoration-none" href="/">
<span className="btn-text">Back to Home</span>
<iconify-icon className="btn-icon bg-white text-dark round-52 rounded-circle hstack justify-content-center fs-7 shadow-sm" icon="lucide:arrow-right"></iconify-icon>
</a>
</div>
</div>
</section>

    </>
  );
}
