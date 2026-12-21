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
            Fast, reliable same-day and express deliveries in Sekondi-Takoradi, Ghana.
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
            <p className="caption" style={{ color: 'var(--text-tertiary)' }}>
              Sekondi-Takoradi, Western Region
            </p>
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
