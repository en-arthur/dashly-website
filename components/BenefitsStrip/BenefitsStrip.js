'use client';

import styles from './BenefitsStrip.module.css';
import { StaggerList, StaggerItem } from '../Motion/MotionPrimitives';

const benefits = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Minutes, not hours',
    desc: 'Fast local delivery across town, with a live ETA before you book.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    title: 'Scheduled',
    desc: 'Plan ahead. Set a pickup time that suits you.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><line x1="12" y1="7" x2="5" y2="17"/><line x1="12" y1="7" x2="19" y2="17"/><line x1="5" y1="19" x2="19" y2="19"/>
      </svg>
    ),
    title: 'Multi-stop',
    desc: 'Drop off at multiple addresses in one trip.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    title: 'Live tracking',
    desc: 'Watch your rider move on a live map.',
  },
];

export default function BenefitsStrip() {
  return (
    <section className={styles.section} aria-label="Key benefits">
      <StaggerList className={`container ${styles.inner}`} stagger={0.06}>
        {benefits.map((b) => (
          <StaggerItem key={b.title} className={styles.item} y={12}>
            <div className={styles.icon} aria-hidden="true">{b.icon}</div>
            <div>
              <p className="label">{b.title}</p>
              <p className="caption" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>{b.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
