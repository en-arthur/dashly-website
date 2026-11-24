import styles from './Hero.module.css';
import WaitlistForm from '../WaitlistForm/WaitlistForm';
import PhoneMockup from '../PhoneMockup/PhoneMockup';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-headline">
      <div className={`container ${styles.inner}`}>
        {/* Text column */}
        <div className={styles.text}>
          <div className={styles.badge}>
            <span className="chip chip-active">Now taking signups</span>
            <span className="chip chip-neutral">Sekondi-Takoradi</span>
          </div>

          <h1 id="hero-headline" className={`display ${styles.headline}`}>
            Spot on,<br />every time.
          </h1>

          <p className={`body ${styles.sub}`} style={{ color: 'var(--text-secondary)' }}>
            Dashly delivers parcels, packages and food across Sekondi-Takoradi.
            Book in seconds, pay with MoMo or cash, track your rider live.
            We&rsquo;re not live yet — be first to know when we are.
          </p>

          <div className={styles.formWrap}>
            <WaitlistForm id="hero-waitlist" />
          </div>

          <p className="caption" style={{ color: 'var(--text-tertiary)', marginTop: 'var(--sp-3)' }}>
            No spam. We&rsquo;ll only contact you at launch.
          </p>
        </div>

        {/* Mockup column */}
        <div className={styles.mockupCol} aria-hidden="true">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
