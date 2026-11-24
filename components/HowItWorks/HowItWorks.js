import styles from './HowItWorks.module.css';

const steps = [
  {
    num: '01',
    title: 'Book',
    desc: 'Enter a pickup and dropoff address. Use a pin on the map or describe a local landmark — whichever is easier.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Pay',
    desc: 'Pay securely with Mobile Money (MoMo) or cash on pickup. See the full price before you confirm.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Track & confirm',
    desc: 'Watch your rider live on the map. The delivery is confirmed when the recipient enters the 4-digit PIN you share with them.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section" aria-labelledby="how-heading">
      <div className="container">
        <div className={styles.sectionHead}>
          <span className="chip chip-neutral">Simple process</span>
          <h2 id="how-heading" className="heading-lg" style={{ marginTop: 'var(--sp-4)' }}>
            How it works
          </h2>
          <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-3)', maxWidth: '480px' }}>
            Three steps from booking to delivery — no account required for your first order.
          </p>
        </div>

        <ol className={styles.steps} aria-label="Delivery steps">
          {steps.map((step, i) => (
            <li key={step.num} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.stepNum} aria-hidden="true">{step.num}</div>
                {i < steps.length - 1 && <div className={styles.connector} aria-hidden="true" />}
              </div>
              <div className={styles.stepContent}>
                <div className={styles.stepIcon} aria-hidden="true">{step.icon}</div>
                <h3 className="heading-sm" style={{ marginTop: 'var(--sp-3)' }}>{step.title}</h3>
                <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-2)' }}>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
