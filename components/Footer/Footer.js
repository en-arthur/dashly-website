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
              {/* TikTok */}
              <a href="#" className={styles.socialLink} aria-label="Dashly on TikTok">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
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
