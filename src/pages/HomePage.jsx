export default function HomePage() {
  return (
    <>

<section className="banner-section position-relative d-flex align-items-end min-vh-100 overflow-hidden">

<div className="hero-video-wrapper">
<video autoPlay className="hero-video-bg" loop muted playsInline preload="metadata">
<source src="/assets/video/video.mp4" type="video/mp4"/>
</video>
<div className="hero-video-overlay"></div>
</div>

<div className="hero-canvas-bg">
<div className="hero-gradient-orb orb-1"></div>
<div className="hero-gradient-orb orb-2"></div>
<div className="hero-grid-mesh"></div>
</div>
<div className="container position-relative z-1">
<div className="d-flex flex-column gap-4 pb-8">
<div className="row align-items-center">
<div className="col-xl-8 col-lg-9">
<div className="d-flex align-items-center gap-4">
<img alt="" className="img-fluid animate-spin" decoding="async" height="36" loading="lazy" src="/assets/images/svgs/primary-leaf.svg" width="36"/>
<p className="mb-0 text-white fs-5 text-opacity-90">
<span className="text-primary fw-bold">Sitely</span> — We build websites and digital tools that help your business reach more customers and manage everyday work more easily.
                </p>
</div>
</div>
</div>
<div className="d-flex align-items-end gap-3">
<h1 className="mb-0 fs-16 text-white lh-1">Sitely</h1>
<a aria-label="Explore Sitely Services" className="p-1 ps-7 bg-primary rounded-pill text-decoration-none" href="#services">
<span className="bg-white round-52 rounded-circle d-flex align-items-center justify-content-center">
<iconify-icon className="fs-8 text-dark" icon="lucide:arrow-down"></iconify-icon>
</span>
</a>
</div>
<div className="hstack gap-2 flex-wrap pt-2">
<span className="badge text-bg-dark border border-secondary px-3 py-2"><iconify-icon className="text-primary me-1" icon="lucide:map-pin"></iconify-icon>Karachi, Pakistan</span>
<span className="badge text-bg-dark px-3 py-2">Small Business Websites</span>
<span className="badge text-bg-dark px-3 py-2">Mobile Apps</span>
<span className="badge text-bg-dark px-3 py-2">WhatsApp &amp; Task Automation</span>
<span className="badge text-bg-dark px-3 py-2">Clean &amp; Easy Design</span>
</div>
</div>
</div>
</section>
<section className="stats-facts py-5 py-lg-11 py-xl-12 position-relative overflow-hidden">
<div className="container">
<div className="row gap-7 gap-xl-0">
<div className="col-xl-4 col-xxl-4">
<div className="d-flex align-items-center gap-7 py-2">
<span className="round-36 flex-shrink-0 text-white rounded-circle bg-primary hstack justify-content-center fw-medium">01</span>
<hr className="border-line"/>
<span className="badge text-bg-dark">What We Value</span>
</div>
</div>
<div className="col-xl-8 col-xxl-7">
<div className="d-flex flex-column gap-9">
<div className="row">
<div className="col-xxl-11">
<div className="d-flex flex-column gap-6">
<h2 className="mb-0">Simple, practical websites and digital tools for everyday businesses.</h2>
<p className="fs-5 mb-0 text-dark opacity-85">At Sitely, we help local shops, clothing brands, restaurants, clinics, and growing businesses get online. We focus on clean designs that look great on mobile phones, load quickly, and make it easy for your customers to get in touch.</p>
</div>
</div>
</div>
<div className="row">
<div className="col-md-6 col-lg-4 mb-7 mb-lg-0">
<div className="d-flex flex-column gap-6 pt-9 border-top">
<h2 className="mb-0 fs-14"><span className="count" data-target="100">100</span>%</h2>
<p className="mb-0 text-dark fw-bold fs-6">Mobile-Friendly</p>
<small className="text-muted fs-4">Works smoothly on all smartphones, tablets, and computers so your customers never struggle to browse.</small>
</div>
</div>
<div className="col-md-6 col-lg-4 mb-7 mb-lg-0">
<div className="d-flex flex-column gap-6 pt-9 border-top">
<h2 className="mb-0 fs-14">Fast</h2>
<p className="mb-0 text-dark fw-bold fs-6">Practical Tools</p>
<small className="text-muted fs-4">Online menus, product catalogues, and WhatsApp ordering tailored to how your business actually operates.</small>
</div>
</div>
<div className="col-md-6 col-lg-4 mb-7 mb-lg-0">
<div className="d-flex flex-column gap-6 pt-9 border-top">
<h2 className="mb-0 fs-14">Direct</h2>
<p className="mb-0 text-dark fw-bold fs-6">Friendly Help</p>
<small className="text-muted fs-4">Speak directly with the person building your project. Clear timelines, honest advice, and ongoing support.</small>
</div>
</div>
</div>
<a className="btn" href="/about">
<span className="btn-text">Learn More About Us</span>
<iconify-icon className="btn-icon bg-white text-dark round-52 rounded-circle hstack justify-content-center fs-7 shadow-sm" icon="lucide:arrow-up-right"></iconify-icon>
</a>
</div>
</div>
</div>
</div>
<div className="position-absolute bottom-0 start-0 opacity-25">
<img alt="" className="img-fluid" decoding="async" loading="lazy" src="/assets/images/backgrounds/stats-facts-bg.svg"/>
</div>
</section>
<section className="services py-5 py-lg-11 py-xl-12 bg-dark" id="services">
<div className="container">
<div className="d-flex flex-column gap-5 gap-xl-10">
<div className="row gap-7 gap-xl-0 align-items-end">
<div className="col-xl-4 col-xxl-4">
<div className="d-flex align-items-center gap-7 py-2">
<span className="round-36 flex-shrink-0 text-white rounded-circle bg-primary hstack justify-content-center fw-medium">03</span>
<hr className="border-line bg-white"/>
<span className="badge text-dark bg-white">Services</span>
</div>
</div>
<div className="col-xl-8 col-xxl-8">
<div className="d-flex flex-column gap-3">
<h2 className="mb-0 text-white fs-13">Artistic, high-performance digital services for modern businesses</h2>
<p className="fs-5 mb-0 text-white text-opacity-80">From fast corporate websites and WhatsApp ecommerce to custom mobile applications, targeted digital marketing, and distinctive graphic design.</p>
</div>
</div>
</div>

<div className="row g-4 pt-2">

<div className="col-lg-4">
<div className="service-art-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Website Design &amp; Development Icon" className="service-icon-bubble">
<svg fill="none" height="28" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="28"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
</div>
<span className="service-num-badge">01</span>
</div>
<span className="badge bg-primary text-white mb-2 fs-2 px-3 py-1">Web Development</span>
<h3 className="text-white fw-bold mb-3 fs-7">Website Design &amp; Development</h3>
<p className="text-white text-opacity-80 fs-4 mb-4">
                    Fast, responsive corporate and business websites crafted for Karachi companies. Engineered for quick mobile loading, Google search visibility, and converting visitors into genuine customer inquiries.
                  </p>
<div className="d-flex flex-wrap gap-2 mb-4">
<span className="service-deliverable-chip"><iconify-icon icon="lucide:zap"></iconify-icon>Fast Mobile Load</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:smartphone"></iconify-icon>Mobile First UI</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:search"></iconify-icon>Local SEO Ready</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:shield-check"></iconify-icon>Full Code Handover</span>
</div>
</div>
<div className="pt-3 border-top border-white border-opacity-10 d-flex align-items-center justify-content-between flex-wrap gap-2">
<a className="link-hover text-white text-opacity-75 fs-3 text-decoration-none" href="/services/website-design-development">Service Details →</a>
<a className="service-card-action" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20am%20interested%20in%20Website%20Design%20and%20Development%20for%20my%20company." rel="noopener noreferrer" target="_blank">
<span>Discuss on WhatsApp</span>
<iconify-icon icon="lucide:arrow-right"></iconify-icon>
</a>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="service-art-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="E-commerce Website Development Icon" className="service-icon-bubble">
<svg fill="none" height="28" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="28"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
</div>
<span className="service-num-badge">02</span>
</div>
<span className="badge bg-primary text-white mb-2 fs-2 px-3 py-1">Online Stores</span>
<h3 className="text-white fw-bold mb-3 fs-7">E-commerce Website Development</h3>
<p className="text-white text-opacity-80 fs-4 mb-4">
                    Custom digital storefronts, clothing catalogues, and retail systems with instant product search, easy variant selection, and 1-tap WhatsApp order routing tailored specifically for Pakistani shoppers.
                  </p>
<div className="d-flex flex-wrap gap-2 mb-4">
<span className="service-deliverable-chip"><iconify-icon icon="logos:whatsapp-icon"></iconify-icon>WhatsApp Orders</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:layers"></iconify-icon>Product Catalogues</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:truck"></iconify-icon>Cash on Delivery</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:refresh-cw"></iconify-icon>Inventory Sync</span>
</div>
</div>
<div className="pt-3 border-top border-white border-opacity-10 d-flex align-items-center justify-content-between flex-wrap gap-2">
<a className="link-hover text-white text-opacity-75 fs-3 text-decoration-none" href="/services/ecommerce-website-development">Service Details →</a>
<a className="service-card-action" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20am%20interested%20in%20an%20E-commerce%20Website%20for%20my%20business." rel="noopener noreferrer" target="_blank">
<span>Discuss on WhatsApp</span>
<iconify-icon icon="lucide:arrow-right"></iconify-icon>
</a>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="service-art-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Mobile Application Development Icon" className="service-icon-bubble">
<svg fill="none" height="28" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="28"><rect height="20" rx="2" ry="2" width="14" x="5" y="2"></rect><path d="M12 18h.01"></path></svg>
</div>
<span className="service-num-badge">03</span>
</div>
<span className="badge bg-primary text-white mb-2 fs-2 px-3 py-1">iOS &amp; Android</span>
<h3 className="text-white fw-bold mb-3 fs-7">Mobile Application Development</h3>
<p className="text-white text-opacity-80 fs-4 mb-4">
                    Cross-platform mobile apps built with React Native and Flutter. Smooth 60 FPS interfaces, push notification alerts, local payment gateway integrations, and offline reliability for daily customer engagement.
                  </p>
<div className="d-flex flex-wrap gap-2 mb-4">
<span className="service-deliverable-chip"><iconify-icon icon="lucide:smartphone"></iconify-icon>React Native / Flutter</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:bell"></iconify-icon>Push Alerts</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:cpu"></iconify-icon>Smooth 60 FPS</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:lock"></iconify-icon>Secure APIs</span>
</div>
</div>
<div className="pt-3 border-top border-white border-opacity-10 d-flex align-items-center justify-content-between flex-wrap gap-2">
<a className="link-hover text-white text-opacity-75 fs-3 text-decoration-none" href="/services/mobile-application-development">Service Details →</a>
<a className="service-card-action" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20am%20interested%20in%20Mobile%20Application%20Development%20for%20my%20business." rel="noopener noreferrer" target="_blank">
<span>Discuss on WhatsApp</span>
<iconify-icon icon="lucide:arrow-right"></iconify-icon>
</a>
</div>
</div>
</div>

<div className="col-lg-6">
<div className="service-art-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Social Media Management Icon" className="service-icon-bubble">
<svg fill="none" height="28" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="28"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
</div>
<span className="service-num-badge">04</span>
</div>
<span className="badge bg-primary text-white mb-2 fs-2 px-3 py-1">Audience &amp; Growth</span>
<h3 className="text-white fw-bold mb-3 fs-7">Social Media Management</h3>
<p className="text-white text-opacity-80 fs-4 mb-4">
                    Strategic social media management across Instagram, Facebook, and LinkedIn for businesses in Karachi and Pakistan. We manage monthly content calendars, post designs, reels, captions, and community engagement to turn followers into customers.
                  </p>
<div className="d-flex flex-wrap gap-2 mb-4">
<span className="service-deliverable-chip"><iconify-icon icon="logos:facebook"></iconify-icon>Meta &amp; Instagram</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:calendar"></iconify-icon>Monthly Content Calendars</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:video"></iconify-icon>Reel &amp; Post Creatives</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:message-circle"></iconify-icon>Community Interaction</span>
</div>
</div>
<div className="pt-3 border-top border-white border-opacity-10 d-flex align-items-center justify-content-between flex-wrap gap-2">
<a className="link-hover text-white text-opacity-75 fs-3 text-decoration-none" href="/services/social-media-management">Service Details →</a>
<a className="service-card-action" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20am%20interested%20in%20Social%20Media%20Management%20for%20my%20business." rel="noopener noreferrer" target="_blank">
<span>Discuss on WhatsApp</span>
<iconify-icon icon="lucide:arrow-right"></iconify-icon>
</a>
</div>
</div>
</div>

<div className="col-lg-6">
<div className="service-art-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Graphic Design &amp; Branding Icon" className="service-icon-bubble">
<svg fill="none" height="28" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="28"><circle cx="13.5" cy="6.5" fill="currentColor" r=".5"></circle><circle cx="17.5" cy="10.5" fill="currentColor" r=".5"></circle><circle cx="8.5" cy="7.5" fill="currentColor" r=".5"></circle><circle cx="6.5" cy="12.5" fill="currentColor" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>
</div>
<span className="service-num-badge">05</span>
</div>
<span className="badge bg-primary text-white mb-2 fs-2 px-3 py-1">Brand Polish &amp; Identity</span>
<h3 className="text-white fw-bold mb-3 fs-7">Graphic Design &amp; Branding</h3>
<p className="text-white text-opacity-80 fs-4 mb-4">
                    Artistic visual identities, vector brand logos, social media creative systems, marketing banners, and packaging. We craft cohesive visual assets that establish trust and make your business stand out from competitors.
                  </p>
<div className="d-flex flex-wrap gap-2 mb-4">
<span className="service-deliverable-chip"><iconify-icon icon="lucide:sparkles"></iconify-icon>Vector Brand Logos</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:layout"></iconify-icon>Social Media Creative Kits</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:package"></iconify-icon>Packaging &amp; Print Assets</span>
<span className="service-deliverable-chip"><iconify-icon icon="lucide:file-check"></iconify-icon>High-Res Source Files</span>
</div>
</div>
<div className="pt-3 border-top border-white border-opacity-10 d-flex align-items-center justify-content-between flex-wrap gap-2">
<a className="link-hover text-white text-opacity-75 fs-3 text-decoration-none" href="/services/graphic-design-branding">Service Details →</a>
<a className="service-card-action" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20am%20interested%20in%20Graphic%20Design%20and%20Branding%20for%20my%20brand." rel="noopener noreferrer" target="_blank">
<span>Discuss on WhatsApp</span>
<iconify-icon icon="lucide:arrow-right"></iconify-icon>
</a>
</div>
</div>
</div>
</div>

<div className="p-4 p-md-5 rounded-4 mt-2 position-relative overflow-hidden" style={{background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)'}}>
<div className="row align-items-center justify-content-between g-4">
<div className="col-lg-8">
<h4 className="text-white fw-bold mb-2 fs-7">Need a tailored package for your business?</h4>
<p className="text-white text-opacity-80 fs-4 mb-0">We can combine web development, branding, and marketing into an affordable, result-driven bundle.</p>
</div>
<div className="col-lg-4 text-lg-end">
<a className="btn btn-success d-inline-flex align-items-center gap-2 py-3 px-4 rounded-pill text-white fw-bold fs-4 text-decoration-none shadow" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20would%20like%20to%20consult%20on%20a%20tailored%20digital%20package%20for%20my%20business." rel="noopener noreferrer" target="_blank">
<iconify-icon className="fs-6" icon="logos:whatsapp-icon"></iconify-icon>
<span>Get a Free WhatsApp Quote</span>
</a>
</div>
</div>
</div>
</div>
</div>
</section>
<section className="why-choose-us py-5 py-lg-11 py-xl-12 bg-light-gray" id="why-sitely">
<div className="container">
<div className="d-flex flex-column gap-5 gap-xl-10">

<div className="row gap-7 gap-xl-0 align-items-end">
<div className="col-xl-4 col-xxl-4">
<div className="d-flex align-items-center gap-7 py-2">
<span className="round-36 flex-shrink-0 text-white rounded-circle bg-primary hstack justify-content-center fw-medium">04</span>
<hr className="border-line"/>
<span className="badge text-bg-dark">WHY SITELY</span>
</div>
</div>
<div className="col-xl-8 col-xxl-8">
<div className="d-flex flex-column gap-3">
<h2 className="mb-0 fs-13">Digital solutions designed for real business growth</h2>
<p className="fs-5 mb-0 text-dark opacity-85">
                  No complex technical jargon, no inflated marketing promises. We build fast, dependable digital tools that make your business easy to find, effortless to browse, and simple to contact.
                </p>
</div>
</div>
</div>

<div className="row g-4 pt-2">

<div className="col-lg-4">
<div className="why-modern-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Local Business Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"></path><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"></path><path d="M2 7h20"></path></svg>
</div>
<span className="why-modern-num">Pillar 01</span>
</div>
<h3 className="text-dark mb-3 fw-bold fs-7">Tailored to Local Business</h3>
<p className="text-secondary fs-4 mb-4">
                    We understand the local Pakistani consumer market. Whether you run an unstitched clothing brand, a food outlet, or professional services, every build is customized for local purchasing habits.
                  </p>
</div>
<div className="d-flex flex-wrap gap-2 pt-3 border-top border-light-subtle">
<span className="why-modern-tag"><iconify-icon className="text-primary me-1" icon="lucide:map-pin"></iconify-icon>Karachi &amp; Pakistan</span>
<span className="why-modern-tag"><iconify-icon className="text-primary me-1" icon="lucide:sliders"></iconify-icon>Custom Scoping</span>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="why-modern-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Mobile Speed Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
</div>
<span className="why-modern-num">Pillar 02</span>
</div>
<h3 className="text-dark mb-3 fw-bold fs-7">Fast Mobile Performance</h3>
<p className="text-secondary fs-4 mb-4">
                    Over 80% of Pakistani buyers browse on mobile phones. Our websites and stores are engineered for rapid loading on local cellular 4G networks, keeping visitors engaged without frustrating delays.
                  </p>
</div>
<div className="d-flex flex-wrap gap-2 pt-3 border-top border-light-subtle">
<span className="why-modern-tag"><iconify-icon className="text-success me-1" icon="lucide:gauge"></iconify-icon>Optimized Loading</span>
<span className="why-modern-tag"><iconify-icon className="text-primary me-1" icon="lucide:smartphone"></iconify-icon>Mobile First UI</span>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="why-modern-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="WhatsApp Ordering Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
</div>
<span className="why-modern-num">Pillar 03</span>
</div>
<h3 className="text-dark mb-3 fw-bold fs-7">Direct WhatsApp Ordering</h3>
<p className="text-secondary fs-4 mb-4">
                    Eliminate friction in customer intake. Direct 1-tap WhatsApp checkout generates pre-filled order messages with product names, sizes, quantities, and customer delivery details.
                  </p>
</div>
<div className="d-flex flex-wrap gap-2 pt-3 border-top border-light-subtle">
<span className="why-modern-tag"><iconify-icon className="me-1" icon="logos:whatsapp-icon"></iconify-icon>1-Tap Ordering</span>
<span className="why-modern-tag"><iconify-icon className="text-success me-1" icon="lucide:check-circle"></iconify-icon>Fast Dispatch</span>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="why-modern-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Asset Handover Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
</div>
<span className="why-modern-num">Pillar 04</span>
</div>
<h3 className="text-dark mb-3 fw-bold fs-7">Complete Deliverable Handover</h3>
<p className="text-secondary fs-4 mb-4">
                    You retain direct control over your domain name, production assets, design files, and hosting credentials upon project completion. No ongoing hostage fees or proprietary lock-ins.
                  </p>
</div>
<div className="d-flex flex-wrap gap-2 pt-3 border-top border-light-subtle">
<span className="why-modern-tag"><iconify-icon className="text-primary me-1" icon="lucide:key"></iconify-icon>Full Handover</span>
<span className="why-modern-tag"><iconify-icon className="text-success me-1" icon="lucide:lock-open"></iconify-icon>No Lock-in</span>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="why-modern-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Transparent Pricing Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><rect height="18" rx="2" ry="2" width="18" x="3" y="4"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line><path d="m9 16 2 2 4-4"></path></svg>
</div>
<span className="why-modern-num">Pillar 05</span>
</div>
<h3 className="text-dark mb-3 fw-bold fs-7">Fixed, Honest Pricing</h3>
<p className="text-secondary fs-4 mb-4">
                    We agree on a clear scope, realistic timeline, and fixed price before beginning work. No hidden surprise invoices, no sudden price changes during development.
                  </p>
</div>
<div className="d-flex flex-wrap gap-2 pt-3 border-top border-light-subtle">
<span className="why-modern-tag"><iconify-icon className="text-success me-1" icon="lucide:check"></iconify-icon>Upfront Quotes</span>
<span className="why-modern-tag"><iconify-icon className="text-primary me-1" icon="lucide:clock"></iconify-icon>On-Time Delivery</span>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="why-modern-card">
<div>
<div className="d-flex align-items-center justify-content-between mb-4">
<div aria-label="Support Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path></svg>
</div>
<span className="why-modern-num">Pillar 06</span>
</div>
<h3 className="text-dark mb-3 fw-bold fs-7">Dedicated Post-Launch Support</h3>
<p className="text-secondary fs-4 mb-4">
                    We do not disappear once your site is live. Our team is available directly on WhatsApp for troubleshooting, catalog updates, price modifications, and ongoing growth guidance.
                  </p>
</div>
<div className="d-flex flex-wrap gap-2 pt-3 border-top border-light-subtle">
<span className="why-modern-tag"><iconify-icon className="me-1" icon="logos:whatsapp-icon"></iconify-icon>Fast WhatsApp Help</span>
<span className="why-modern-tag"><iconify-icon className="text-primary me-1" icon="lucide:refresh-cw"></iconify-icon>Maintenance</span>
</div>
</div>
</div>
</div>

<div className="p-5 rounded-4 mt-2 position-relative overflow-hidden shadow-sm" style={{background: 'linear-gradient(135deg, #101A33 0%, #1A284A 100%)'}}>
<div className="row align-items-center justify-content-between g-4 position-relative z-1">
<div className="col-lg-7">
<span className="badge bg-primary text-white mb-3">Direct Collaboration</span>
<h3 className="text-white mb-2 fs-9 fw-bold">Let's build something exceptional for your business</h3>
<p className="text-white text-opacity-80 fs-5 mb-0">
                  Discuss your goals, get an upfront price estimate, and see how our digital services can drive your daily customer engagement.
                </p>
</div>
<div className="col-lg-5 text-lg-end">
<div className="d-flex flex-column flex-sm-row justify-content-lg-end gap-3">
<a className="btn btn-success d-inline-flex align-items-center justify-content-center gap-2 py-3 px-4 text-white rounded-pill text-decoration-none shadow fs-4 fw-bold" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business." rel="noopener noreferrer" target="_blank">
<iconify-icon className="fs-6" icon="logos:whatsapp-icon"></iconify-icon>
<span>Message on WhatsApp</span>
</a>
<a className="btn btn-light d-inline-flex align-items-center justify-content-center gap-2 py-3 px-4 rounded-pill text-decoration-none fs-4 fw-bold" href="/contact">
<span>Contact Studio</span>
<iconify-icon className="text-primary" icon="lucide:arrow-right"></iconify-icon>
</a>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<section className="built-with-tools py-5 py-lg-11 py-xl-12 bg-white" id="tools">
<div className="container">
<div className="d-flex flex-column gap-5 gap-xl-10">
<div className="row gap-7 gap-xl-0 align-items-end">
<div className="col-xl-4 col-xxl-4">
<div className="d-flex align-items-center gap-7 py-2">
<span className="round-36 flex-shrink-0 text-white rounded-circle bg-primary hstack justify-content-center fw-medium">05</span>
<hr className="border-line"/>
<span className="badge text-bg-dark">Technologies</span>
</div>
</div>
<div className="col-xl-8 col-xxl-8">
<div className="d-flex flex-column gap-3">
<h2 className="mb-0 fs-13">Engineered with modern, battle-tested technologies</h2>
<p className="fs-5 mb-0 text-dark opacity-85">We select proven tools and cloud platforms tailored to your business needs, ensuring dependable security, fast mobile performance, and high uptime.</p>
</div>
</div>
</div>

<div className="row g-4 pt-2">

<div className="col-lg-4">
<div className="tech-stack-card">
<div className="d-flex align-items-center gap-3 mb-3">
<div aria-label="Web Stack Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
</div>
<div>
<h3 className="fs-6 fw-bold text-dark mb-0">Web &amp; Store Stack</h3>
<small className="text-muted">High-Speed Frontend</small>
</div>
</div>
<p className="text-secondary fs-4 mb-4">Fast-rendering web frameworks and commerce systems optimized for speed, local search, and smooth user flow.</p>
<div className="d-flex flex-wrap gap-2">
<span className="tech-badge-pill"><img alt="Next.js" height="16" src="/assets/images/tools/nextjs.svg" width="16"/> Next.js</span>
<span className="tech-badge-pill"><img alt="React" height="16" src="/assets/images/tools/react.svg" width="16"/> React</span>
<span className="tech-badge-pill"><img alt="JavaScript" height="16" src="/assets/images/tools/javascript.svg" width="16"/> JavaScript</span>
<span className="tech-badge-pill"><img alt="TypeScript" height="16" src="/assets/images/tools/typescript.svg" width="16"/> TypeScript</span>
<span className="tech-badge-pill"><img alt="WordPress" height="16" src="/assets/images/tools/wordpress.svg" width="16"/> WordPress</span>
<span className="tech-badge-pill"><iconify-icon className="fs-4" icon="logos:tailwindcss-icon"></iconify-icon> Tailwind CSS</span>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="tech-stack-card">
<div className="d-flex align-items-center gap-3 mb-3">
<div aria-label="Mobile Stack Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><rect height="20" rx="2" ry="2" width="14" x="5" y="2"></rect><path d="M12 18h.01"></path></svg>
</div>
<div>
<h3 className="fs-6 fw-bold text-dark mb-0">Mobile &amp; Cloud Stack</h3>
<small className="text-muted">Cross-Platform &amp; Scale</small>
</div>
</div>
<p className="text-secondary fs-4 mb-4">Native 60 FPS mobile runtimes, cloud backend infrastructure, and scalable databases for seamless data handling.</p>
<div className="d-flex flex-wrap gap-2">
<span className="tech-badge-pill"><img alt="Flutter" height="16" src="/assets/images/tools/flutter.svg" width="16"/> Flutter</span>
<span className="tech-badge-pill"><img alt="React Native" height="16" src="/assets/images/tools/react.svg" width="16"/> React Native</span>
<span className="tech-badge-pill"><img alt="Node.js" height="16" src="/assets/images/tools/nodejs.svg" width="16"/> Node.js</span>
<span className="tech-badge-pill"><img alt="Firebase" height="16" src="/assets/images/tools/firebase.svg" width="16"/> Firebase</span>
<span className="tech-badge-pill"><iconify-icon className="fs-4" icon="logos:supabase-icon"></iconify-icon> Supabase</span>
<span className="tech-badge-pill"><iconify-icon className="fs-4" icon="logos:postgresql"></iconify-icon> PostgreSQL</span>
</div>
</div>
</div>

<div className="col-lg-4">
<div className="tech-stack-card">
<div className="d-flex align-items-center gap-3 mb-3">
<div aria-label="Design Stack Icon" className="why-modern-icon">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><circle cx="13.5" cy="6.5" fill="currentColor" r=".5"></circle><circle cx="17.5" cy="10.5" fill="currentColor" r=".5"></circle><circle cx="8.5" cy="7.5" fill="currentColor" r=".5"></circle><circle cx="6.5" cy="12.5" fill="currentColor" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>
</div>
<div>
<h3 className="fs-6 fw-bold text-dark mb-0">Design &amp; Growth Stack</h3>
<small className="text-muted">Visuals &amp; Conversion</small>
</div>
</div>
<p className="text-secondary fs-4 mb-4">Precision design tools, Meta and Google advertising analytics, and automated messaging integrations.</p>
<div className="d-flex flex-wrap gap-2">
<span className="tech-badge-pill"><img alt="Figma" height="16" src="/assets/images/tools/figma.svg" width="16"/> Figma</span>
<span className="tech-badge-pill"><iconify-icon className="fs-4" icon="logos:adobe-illustrator"></iconify-icon> Illustrator</span>
<span className="tech-badge-pill"><iconify-icon className="fs-4" icon="logos:facebook"></iconify-icon> Meta Ads</span>
<span className="tech-badge-pill"><iconify-icon className="fs-4" icon="logos:google-icon"></iconify-icon> Google Ads</span>
<span className="tech-badge-pill"><iconify-icon className="fs-4" icon="logos:whatsapp-icon"></iconify-icon> WhatsApp API</span>
<span className="tech-badge-pill"><img alt="n8n" height="16" src="/assets/images/tools/n8n.svg" width="16"/> n8n Sync</span>
</div>
</div>
</div>
</div>

<div className="tools-marquee-container">
<div className="tools-track">

<div className="tool-chip"><img alt="React" decoding="async" height="28" loading="lazy" src="/assets/images/tools/react.svg" width="28"/><span className="text-white fw-bold fs-4">React</span></div>
<div className="tool-chip"><img alt="Next.js" decoding="async" height="28" loading="lazy" src="/assets/images/tools/nextjs.svg" width="28"/><span className="text-white fw-bold fs-4">Next.js</span></div>
<div className="tool-chip"><img alt="JavaScript" decoding="async" height="28" loading="lazy" src="/assets/images/tools/javascript.svg" width="28"/><span className="text-white fw-bold fs-4">JavaScript</span></div>
<div className="tool-chip"><img alt="TypeScript" decoding="async" height="28" loading="lazy" src="/assets/images/tools/typescript.svg" width="28"/><span className="text-white fw-bold fs-4">TypeScript</span></div>
<div className="tool-chip"><img alt="Flutter" decoding="async" height="28" loading="lazy" src="/assets/images/tools/flutter.svg" width="28"/><span className="text-white fw-bold fs-4">Flutter</span></div>
<div className="tool-chip"><img alt="Node.js" decoding="async" height="28" loading="lazy" src="/assets/images/tools/nodejs.svg" width="28"/><span className="text-white fw-bold fs-4">Node.js</span></div>
<div className="tool-chip"><img alt="Firebase" decoding="async" height="28" loading="lazy" src="/assets/images/tools/firebase.svg" width="28"/><span className="text-white fw-bold fs-4">Firebase</span></div>
<div className="tool-chip"><img alt="WordPress" decoding="async" height="28" loading="lazy" src="/assets/images/tools/wordpress.svg" width="28"/><span className="text-white fw-bold fs-4">WordPress</span></div>
<div className="tool-chip"><img alt="Figma" decoding="async" height="28" loading="lazy" src="/assets/images/tools/figma.svg" width="28"/><span className="text-white fw-bold fs-4">Figma</span></div>
<div className="tool-chip"><img alt="GitHub" decoding="async" height="28" loading="lazy" src="/assets/images/tools/github.svg" width="28"/><span className="text-white fw-bold fs-4">GitHub</span></div>
<div className="tool-chip"><img alt="Google Cloud" decoding="async" height="28" loading="lazy" src="/assets/images/tools/googlecloud.svg" width="28"/><span className="text-white fw-bold fs-4">Google Cloud</span></div>
<div className="tool-chip"><img alt="AWS" decoding="async" height="28" loading="lazy" src="/assets/images/tools/aws.svg" width="28"/><span className="text-white fw-bold fs-4">AWS</span></div>
<div className="tool-chip"><img alt="n8n" decoding="async" height="28" loading="lazy" src="/assets/images/tools/n8n.svg" width="28"/><span className="text-white fw-bold fs-4">n8n Automation</span></div>

<div className="tool-chip"><img alt="React" decoding="async" height="28" loading="lazy" src="/assets/images/tools/react.svg" width="28"/><span className="text-white fw-bold fs-4">React</span></div>
<div className="tool-chip"><img alt="Next.js" decoding="async" height="28" loading="lazy" src="/assets/images/tools/nextjs.svg" width="28"/><span className="text-white fw-bold fs-4">Next.js</span></div>
<div className="tool-chip"><img alt="JavaScript" decoding="async" height="28" loading="lazy" src="/assets/images/tools/javascript.svg" width="28"/><span className="text-white fw-bold fs-4">JavaScript</span></div>
<div className="tool-chip"><img alt="TypeScript" decoding="async" height="28" loading="lazy" src="/assets/images/tools/typescript.svg" width="28"/><span className="text-white fw-bold fs-4">TypeScript</span></div>
<div className="tool-chip"><img alt="Flutter" decoding="async" height="28" loading="lazy" src="/assets/images/tools/flutter.svg" width="28"/><span className="text-white fw-bold fs-4">Flutter</span></div>
<div className="tool-chip"><img alt="Node.js" decoding="async" height="28" loading="lazy" src="/assets/images/tools/nodejs.svg" width="28"/><span className="text-white fw-bold fs-4">Node.js</span></div>
<div className="tool-chip"><img alt="Firebase" decoding="async" height="28" loading="lazy" src="/assets/images/tools/firebase.svg" width="28"/><span className="text-white fw-bold fs-4">Firebase</span></div>
<div className="tool-chip"><img alt="WordPress" decoding="async" height="28" loading="lazy" src="/assets/images/tools/wordpress.svg" width="28"/><span className="text-white fw-bold fs-4">WordPress</span></div>
<div className="tool-chip"><img alt="Figma" decoding="async" height="28" loading="lazy" src="/assets/images/tools/figma.svg" width="28"/><span className="text-white fw-bold fs-4">Figma</span></div>
<div className="tool-chip"><img alt="GitHub" decoding="async" height="28" loading="lazy" src="/assets/images/tools/github.svg" width="28"/><span className="text-white fw-bold fs-4">GitHub</span></div>
<div className="tool-chip"><img alt="Google Cloud" decoding="async" height="28" loading="lazy" src="/assets/images/tools/googlecloud.svg" width="28"/><span className="text-white fw-bold fs-4">Google Cloud</span></div>
<div className="tool-chip"><img alt="AWS" decoding="async" height="28" loading="lazy" src="/assets/images/tools/aws.svg" width="28"/><span className="text-white fw-bold fs-4">AWS</span></div>
<div className="tool-chip"><img alt="n8n" decoding="async" height="28" loading="lazy" src="/assets/images/tools/n8n.svg" width="28"/><span className="text-white fw-bold fs-4">n8n Automation</span></div>
</div>
</div>
<div className="text-center pt-2">
<p className="text-muted fs-3 mb-0">All trademarks and logos belong to their respective owners. Sitely uses these tools to build client solutions.</p>
</div>
</div>
</div>
</section>
<section className="faq py-5 py-lg-11 py-xl-12 bg-light-gray" id="faq">
<div className="container">
<div className="d-flex flex-column gap-5 gap-xl-11">
<div className="row gap-7 gap-xl-0 align-items-end">
<div className="col-xl-4 col-xxl-4">
<div className="d-flex align-items-center gap-7 py-2">
<span className="round-36 flex-shrink-0 text-white rounded-circle bg-primary hstack justify-content-center fw-medium">06</span>
<hr className="border-line bg-white"/>
<span className="badge text-bg-dark">FAQs</span>
</div>
</div>
<div className="col-xl-8 col-xxl-7">
<div className="row">
<div className="col-xxl-10">
<div className="d-flex flex-column gap-3">
<h2 className="mb-0 fs-13">Questions business owners ask us</h2>
<p className="fs-5 mb-0 text-dark opacity-85">Simple, practical answers about our services, process, timelines, and pricing.</p>
</div>
</div>
</div>
</div>
</div>
<div className="row justify-content-end">
<div className="col-xl-8">
<div className="accordion accordion-flush" id="accordionFlushExample">

<div className="accordion-item">
<h2 className="accordion-header">
<button aria-controls="faq1" aria-expanded="false" className="accordion-button collapsed fs-7 fw-bold" data-bs-target="#faq1" data-bs-toggle="collapse" type="button">
                      1. Which services does Sitely provide for businesses?
                    </button>
</h2>
<div className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample" id="faq1">
<div className="accordion-body pt-0 fs-5 text-dark">
                      We specialize in five fundamental services built to establish credibility and drive sales: <strong>Website Design &amp; Development</strong> (custom responsive business websites optimized for mobile and local search), <strong>E-commerce Website Development</strong> (digital product catalogues with 1-tap WhatsApp checkout), <strong>Mobile Application Development</strong> (cross-platform Android &amp; iOS apps), <strong>Social Media Management</strong> (strategic content planning, post and reel design, and community growth), and <strong>Graphic Design &amp; Branding</strong> (vector brand logos, social media creative packs, and packaging design).
                    </div>
</div>
</div>

<div className="accordion-item">
<h2 className="accordion-header">
<button aria-controls="faq2" aria-expanded="false" className="accordion-button collapsed fs-7 fw-bold" data-bs-target="#faq2" data-bs-toggle="collapse" type="button">
                      2. How does WhatsApp ordering work on an Ecommerce Store?
                    </button>
</h2>
<div className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample" id="faq2">
<div className="accordion-body pt-0 fs-5 text-dark">
                      When customers browse your online catalogue, they can filter products, pick their size or variant, and tap "Order on WhatsApp". The system instantly opens WhatsApp with a pre-formatted message listing the items, quantities, order total, and customer delivery address. Your team can confirm the order and dispatch via Cash on Delivery in seconds with zero complicated forms.
                    </div>
</div>
</div>

<div className="accordion-item">
<h2 className="accordion-header">
<button aria-controls="faq3" aria-expanded="false" className="accordion-button collapsed fs-7 fw-bold" data-bs-target="#faq3" data-bs-toggle="collapse" type="button">
                      3. How fast will my website load on mobile phones in Pakistan?
                    </button>
</h2>
<div className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample" id="faq3">
<div className="accordion-body pt-0 fs-5 text-dark">
                      Every website we build is optimized for rapid loading on standard Pakistani mobile connections. Over 80% of your visitors browse on smartphones, so we prioritize lightweight clean code, compressed images, and modern web standards to ensure smooth, responsive browsing without frustrating delays.
                    </div>
</div>
</div>

<div className="accordion-item">
<h2 className="accordion-header">
<button aria-controls="faq4" aria-expanded="false" className="accordion-button collapsed fs-7 fw-bold" data-bs-target="#faq4" data-bs-toggle="collapse" type="button">
                      4. How long does a project take to design and launch?
                    </button>
</h2>
<div className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample" id="faq4">
<div className="accordion-body pt-0 fs-5 text-dark">
                      Project timelines depend on features and catalogue size. A standard Business Website is typically delivered in 7 to 14 days. An Ecommerce Store or custom Mobile App usually takes 2 to 3 weeks. We agree upon a fixed, clear milestone schedule before beginning any work.
                    </div>
</div>
</div>

<div className="accordion-item">
<h2 className="accordion-header">
<button aria-controls="faq5" className="accordion-button collapsed fs-7 fw-bold" data-bs-target="#faq5" data-bs-toggle="collapse" type="button">
                      5. Do I get complete access and handover of my website and assets?
                    </button>
</h2>
<div className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample" id="faq5">
<div className="accordion-body pt-0 fs-5 text-dark">
                      Yes. Once the project is delivered and finalized, all design source assets, domain configurations, production files, and hosting credentials are fully handed over to you. We do not charge arbitrary retention fees or lock you into proprietary platforms.
                    </div>
</div>
</div>

<div className="accordion-item border-bottom">
<h2 className="accordion-header">
<button aria-controls="faq6" aria-expanded="false" className="accordion-button collapsed fs-7 fw-bold" data-bs-target="#faq6" data-bs-toggle="collapse" type="button">
                      6. How do we get started and discuss project requirements?
                    </button>
</h2>
<div className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample" id="faq6">
<div className="accordion-body pt-0 fs-5 text-dark">
                      Simply message us directly on WhatsApp or call us at <strong>+92 309 2792622</strong>. Share what products or services your business offers and what goals you want to achieve. We will review your requirements and provide clear guidance with an honest, upfront quote.
                    </div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<section className="get-in-touch py-5 py-lg-11 py-xl-12 bg-light-gray" id="contact">
<div className="container">
<div className="d-flex flex-column gap-5 gap-xl-10">
<div className="row gap-7 gap-xl-0 align-items-end">
<div className="col-xl-4 col-xxl-4">
<div className="d-flex align-items-center gap-7 py-2">
<span className="round-36 flex-shrink-0 text-white rounded-circle bg-primary hstack justify-content-center fw-medium">07</span>
<hr className="border-line bg-white"/>
<span className="badge text-bg-dark">Contact Us</span>
</div>
</div>
<div className="col-xl-8 col-xxl-7">
<div className="row">
<div className="col-xxl-8">
<div className="d-flex flex-column gap-3">
<h2 className="mb-0 fs-13">Start a project with Sitely</h2>
<p className="fs-5 mb-0 text-dark opacity-85">Have an upcoming website idea, online store, mobile app, or design project? Message us directly on WhatsApp or give us a call for immediate guidance and clear pricing.</p>
</div>
</div>
</div>
</div>
</div>
<div className="row justify-content-between gap-7 gap-xl-0">
<div className="col-xl-5">
<div className="d-flex flex-column gap-4">
<p className="mb-0 fs-5 text-dark opacity-85">
                  We provide direct project consultations with transparent scopes, honest turnaround times, and clear pricing for businesses across Karachi and Pakistan.
                </p>
<div className="pt-3 border-top">
<p className="mb-1 text-muted fs-3">WhatsApp Message (Fastest)</p>
<a className="fs-5 text-dark fw-bold text-decoration-none hstack gap-2" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business." rel="noopener noreferrer" target="_blank">
<iconify-icon className="fs-6" icon="logos:whatsapp-icon"></iconify-icon>
                    +92 309 2792622
                  </a>
<small className="text-muted d-block mt-1">Quick replies within minutes</small>
</div>
<div className="pt-2">
<p className="mb-1 text-muted fs-3">Direct Phone Call</p>
<a className="fs-5 text-dark fw-bold text-decoration-none hstack gap-2" href="tel:+923092792622">
<iconify-icon className="text-primary fs-6" icon="lucide:phone-call"></iconify-icon>
                    +92 309 2792622
                  </a>
<small className="text-muted d-block mt-1">Available Mon – Sat, 9:00 AM – 9:00 PM PKT</small>
</div>
<div className="pt-3 border-top">
<p className="mb-1 text-muted fs-3">Direct Email</p>
<a className="fs-5 text-dark fw-bold text-decoration-none hstack gap-2" href="mailto:sitelydigitalstudio@gmail.com">
<iconify-icon className="text-primary fs-6" icon="lucide:mail"></iconify-icon>
                    sitelydigitalstudio@gmail.com
                  </a>
</div>
<div className="pt-2">
<p className="mb-1 text-muted fs-3">Facebook Page</p>
<a className="fs-5 text-dark fw-bold text-decoration-none hstack gap-2" href="https://www.facebook.com/sitelypk" rel="noopener noreferrer" target="_blank">
<iconify-icon className="fs-6" icon="logos:facebook"></iconify-icon>
                    facebook.com/sitelypk
                  </a>
</div>
<div className="pt-2">
<p className="mb-1 text-muted fs-3">Location &amp; Reach</p>
<p className="mb-0 fs-6 text-dark fw-medium">Karachi, Pakistan • Serving businesses locally &amp; globally</p>
</div>
</div>
</div>
<div className="col-xl-7">
<div className="d-flex flex-column gap-4">

<div className="p-4 p-md-5 bg-white border rounded-4 shadow-sm">
<div className="d-flex align-items-center justify-content-between mb-3">
<span className="badge bg-success text-white fs-3 px-3 py-2 rounded-pill">WhatsApp Consultation</span>
<iconify-icon className="fs-7" icon="logos:whatsapp-icon"></iconify-icon>
</div>
<h3 className="fw-bold text-dark mb-2">Message us on WhatsApp</h3>
<p className="text-muted fs-5 mb-4">Share your requirements, existing social pages, or reference websites. We will review them and send you an honest, easy-to-understand breakdown.</p>
<div className="d-flex flex-wrap align-items-center justify-content-between gap-3 p-3 bg-light rounded-3 mb-4">
<div>
<small className="text-muted d-block fs-3">WhatsApp Number</small>
<strong className="fs-5 text-dark">+92 309 2792622</strong>
</div>
<span className="badge bg-success bg-opacity-10 text-success fs-3 px-3 py-2">Quick Replies</span>
</div>
<a className="btn btn-success w-100 py-3 rounded-pill text-white fw-bold fs-4 d-inline-flex align-items-center justify-content-center gap-2 text-decoration-none shadow-sm" href="https://wa.me/923092792622?text=Hi%20Sitely,%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business." rel="noopener noreferrer" target="_blank">
<iconify-icon className="fs-5" icon="logos:whatsapp-icon"></iconify-icon>
<span>Message on WhatsApp</span>
</a>
</div>

<div className="p-4 p-md-5 bg-white border rounded-4 shadow-sm">
<div className="d-flex align-items-center justify-content-between mb-3">
<span className="badge bg-primary text-white fs-3 px-3 py-2 rounded-pill">Call Directly</span>
<iconify-icon className="fs-7 text-primary" icon="lucide:phone-outgoing"></iconify-icon>
</div>
<h3 className="fw-bold text-dark mb-2">Call for Direct Consultation</h3>
<p className="text-muted fs-5 mb-4">Have questions about project costs, delivery timelines, or feature scope? Call our studio directly for immediate advice and transparent pricing.</p>
<div className="d-flex flex-wrap align-items-center justify-content-between gap-3 p-3 bg-light rounded-3 mb-4">
<div>
<small className="text-muted d-block fs-3">Phone Line</small>
<strong className="fs-5 text-dark">+92 309 2792622</strong>
</div>
<span className="badge bg-success bg-opacity-10 text-success fs-3 px-3 py-2">Available Mon – Sat</span>
</div>
<a className="btn btn-primary w-100 py-3 rounded-pill text-white fw-bold fs-4 d-inline-flex align-items-center justify-content-center gap-2 text-decoration-none shadow-sm" href="tel:+923092792622">
<iconify-icon className="fs-5" icon="lucide:phone-call"></iconify-icon>
<span>Call +92 309 2792622</span>
</a>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

    </>
  );
}
