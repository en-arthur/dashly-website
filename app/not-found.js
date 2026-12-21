import Link from 'next/link';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

export const metadata = {
  title: 'Page not found | Dashly Delivery',
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="section">
        <div className="container" style={{ maxWidth: '640px', paddingBlock: 'var(--sp-16)' }}>
          <span className="chip chip-neutral">404</span>
          <h1 className="heading-lg" style={{ marginTop: 'var(--sp-4)' }}>
            We couldn&rsquo;t find that page.
          </h1>
          <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-3)' }}>
            The link may have moved or the address might be mistyped. Head back home
            to book a delivery or learn how Dashly works.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-3)', marginTop: 'var(--sp-8)' }}>
            <Link href="/" className="btn btn-primary">
              Back to home
            </Link>
            <a href="mailto:hello@dashly.com.gh" className="btn btn-secondary">
              Contact support
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
