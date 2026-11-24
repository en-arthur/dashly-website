import styles from './FinalCTA.module.css';
import WaitlistForm from '../WaitlistForm/WaitlistForm';

export default function FinalCTA() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <span className="chip" style={{ background: 'var(--gray-800)', color: 'var(--text-on-dark)' }}>
              Coming soon
            </span>
            <h2 id="cta-heading" className="heading-lg" style={{ color: 'var(--text-on-dark)', marginTop: 'var(--sp-6)' }}>
              Be the first to<br />use Dashly.
            </h2>
            <p className="body" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-4)', maxWidth: '440px' }}>
              We&rsquo;re building something worth waiting for. Leave your number
              and we&rsquo;ll let you know the moment Dashly goes live in Sekondi-Takoradi.
            </p>
          </div>
          <div className={styles.formWrap}>
            <WaitlistForm id="cta-waitlist" dark />
          </div>
        </div>
      </div>
    </section>
  );
}
