import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';
import WebsiteDesignPage from './pages/services/WebsiteDesignPage';
import EcommercePage from './pages/services/EcommercePage';
import MobileAppPage from './pages/services/MobileAppPage';
import SocialMediaPage from './pages/services/SocialMediaPage';
import GraphicDesignPage from './pages/services/GraphicDesignPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/services/website-design-development" element={<WebsiteDesignPage />} />
            <Route path="/services/ecommerce-website-development" element={<EcommercePage />} />
            <Route path="/services/mobile-application-development" element={<MobileAppPage />} />
            <Route path="/services/social-media-management" element={<SocialMediaPage />} />
            <Route path="/services/graphic-design-branding" element={<GraphicDesignPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </Layout>
    </BrowserRouter>
  );
}
