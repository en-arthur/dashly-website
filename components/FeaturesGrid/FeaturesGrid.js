'use client';

import styles from './FeaturesGrid.module.css';
import { FadeUp, StaggerItem, StaggerList } from '../Motion/MotionPrimitives';

const features = [
  {
    title: 'Multi-stop deliveries',
    desc: 'Send parcels to several addresses in a single booking. Perfect for businesses that dispatch daily.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/>
        <line x1="12" y1="7" x2="5" y2="17"/><line x1="12" y1="7" x2="19" y2="17"/>
      </svg>
    ),
  },
  {
    title: 'Delivery PIN confirmation',
    desc: 'A 4-digit PIN is generated for each order. Delivery is only confirmed when the recipient enters it, with no disputes.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
  },
  {
    title: 'Transparent pricing',
    desc: 'Price is based on distance. You see a full breakdown (base fee, distance charge, and any extras) before you pay.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
  {
    title: 'Mobile Money & cash',
    desc: 'Pay with MTN MoMo, Telecel Cash, or plain cash on pickup. No card required, ever.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
  },
  {
    title: 'Live rider tracking',
    desc: 'Open the app or tracking link to see exactly where your rider is on a live map, in real time.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
        <path d="M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/>
      </svg>
    ),
  },
  {
    title: 'Landmark-based booking',
    desc: 'No need for a precise address. Describe a well-known spot like a school, market, or junction, and we find it.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
  },
];

export default function FeaturesGrid() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="features-heading">
      <div className="container">
        <FadeUp className={styles.head}>
          <span className="chip chip-neutral">What you get</span>
          <h2 id="features-heading" className="heading-lg" style={{ marginTop: 'var(--sp-4)' }}>
            Built to be reliable
          </h2>
          <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-3)', maxWidth: '480px' }}>
            Every feature is there to solve a real problem, not just to look good.
          </p>
        </FadeUp>

        <StaggerList className={styles.grid} role="list" stagger={0.07}>
          {features.map((f) => (
            <StaggerItem key={f.title} className={`card ${styles.card}`} role="listitem" hoverY={-3}>
              <div className={styles.cardIcon} aria-hidden="true">{f.icon}</div>
              <h3 className="heading-sm" style={{ marginTop: 'var(--sp-4)' }}>{f.title}</h3>
              <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-2)' }}>{f.desc}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
