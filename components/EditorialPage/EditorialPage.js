import Link from 'next/link';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import styles from './EditorialPage.module.css';

/**
 * Shared layout shell for informational and legal pages (About, Terms, Privacy).
 */
export default function EditorialPage({
  chip,
  title,
  lead,
  updated,
  sections,
  cta,
}) {
  return (
    <>
      <Navbar />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroInner}>
              <Link href="/" className={styles.backLink}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Back to home
              </Link>

              <div>
                <span className="chip chip-neutral">{chip}</span>
              </div>

              <h1 className={`heading-lg ${styles.title}`}>{title}</h1>
              <p className={`body ${styles.lead}`}>{lead}</p>
              {updated && (
                <p className={`caption ${styles.updated}`}>{updated}</p>
              )}
            </div>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className="container">
            <div className={styles.content}>
              {sections.map((section) => (
                <article key={section.heading} className={styles.sectionBlock}>
                  <h2 className="heading-sm">{section.heading}</h2>
                  <div className={`body ${styles.sectionBody}`}>
                    {section.paragraphs?.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                    {section.items && (
                      <ul className={styles.list}>
                        {section.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {section.footer}
                  </div>
                </article>
              ))}

              {cta && (
                <div className={styles.ctaCard}>
                  <div className={styles.ctaText}>
                    <h2 className="heading-sm">{cta.heading}</h2>
                    <p className="caption" style={{ color: 'var(--text-secondary)' }}>
                      {cta.desc}
                    </p>
                  </div>
                  <div className={styles.ctaActions}>
                    <Link href={cta.href} className="btn btn-primary btn-sm">
                      {cta.label}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
