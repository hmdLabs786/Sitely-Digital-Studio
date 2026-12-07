import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';

export default function NotFoundPage() {
  return (
    <div>
      <PageBanner
        badge="404 Error"
        breadcrumb="Page Not Found"
        title="This Page Could Not Be Found"
        subtitle="The page you are looking for may have been moved or does not exist."
      />
      <section className="sitely-section text-center">
        <div className="container">
          <Link to="/" className="sitely-btn-primary">
            <span>Return to Home</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
