import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div className="page-wrapper overflow-hidden">{children}</div>
      <Footer />
      <ScrollToTop />
    </>
  );
}
