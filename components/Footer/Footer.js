import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logoLink} aria-label="Dashly home">
            <img
              src="/images/brand/dashly-logo-horizontal-dark.png"
              alt="Dashly"
              className={styles.logoImg}
            />
          </Link>
          <p className="caption" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-3)', maxWidth: '260px' }}>
            Fast, reliable deliveries in Sekondi-Takoradi, Ghana.
            Launching soon.
          </p>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <p className={styles.linkGroupTitle}>Company</p>
            <Link href="/about" className={styles.link}>About us</Link>
            <Link href="/#how-it-works" className={styles.link}>How it works</Link>
            <Link href="/#business" className={styles.link}>For businesses</Link>
            <Link href="/#developers" className={styles.link}>Developers</Link>
            <Link href="/#faq" className={styles.link}>FAQ</Link>
            <Link href="/#coverage" className={styles.link}>Coverage</Link>
          </div>
          <div className={styles.linkGroup}>
            <p className={styles.linkGroupTitle}>Legal</p>
            <Link href="/terms" className={styles.link}>Terms of Service</Link>
            <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
          </div>
          <div className={styles.linkGroup}>
            <p className={styles.linkGroupTitle}>Contact</p>
            <a href="mailto:hello@dashly.com.gh" className={styles.link}>hello@dashly.com.gh</a>
            <div className={styles.socials}>
              {/* Twitter/X */}
              <a href="#" className={styles.socialLink} aria-label="Dashly on X (Twitter)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l16 16M4 20L20 4"/>
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" className={styles.socialLink} aria-label="Dashly on Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" className={styles.socialLink} aria-label="Dashly on Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <hr className="divider" />
        <div className={styles.bottomRow}>
          <p className="caption" style={{ color: 'var(--text-tertiary)' }}>
            &copy; {year} Dashly. All rights reserved.
          </p>
          <p className="caption" style={{ color: 'var(--text-tertiary)' }}>
            Sekondi-Takoradi, Ghana
          </p>
        </div>
      </div>
    </footer>
  );
}
