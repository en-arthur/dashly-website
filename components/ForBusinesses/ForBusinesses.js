'use client';

import styles from './ForBusinesses.module.css';
import { FadeUp, StaggerItem, StaggerList } from '../Motion/MotionPrimitives';

const useCases = [
  {
    title: 'Retail shops',
    desc: 'Send orders out from your store every day without hiring your own rider.',
    image: '/images/retailstore.jpg',
    imageAlt: 'Retail store aisle stocked with packaged goods and a staff member',
    imagePosition: 'center center',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    title: 'Pharmacies',
    desc: 'Deliver prescriptions and health products to customers who cannot come in.',
    image: '/images/biz-pharmacy.jpg',
    imageAlt: 'African pharmacist assisting a customer inside a modern pharmacy',
    imagePosition: 'center 20%',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    title: 'Food vendors',
    desc: 'Get hot meals to customers faster with live tracking and PIN confirmation.',
    image: '/images/biz-food.jpg',
    imageAlt: 'Fresh West African jollof rice, grilled skewers, and fish ready for delivery',
    imagePosition: 'center center',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    title: 'Logistics hubs',
    desc: 'Collect from multiple suppliers and consolidate deliveries into one trip.',
    image: '/images/biz-logistics.jpg',
    imageAlt: 'Dispatch coordinator preparing a cardboard parcel for shipment',
    imagePosition: 'center center',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
];

export default function ForBusinesses() {
  return (
    <section id="business" className="section" aria-labelledby="business-heading">
      <div className="container">
        <div className={styles.inner}>
          <FadeUp className={styles.text}>
            <span className="chip chip-neutral">For businesses</span>
            <h2 id="business-heading" className={`heading-lg ${styles.heading}`}>
              You send a lot.<br />We make that easier.
            </h2>
            <p className={`body ${styles.lead}`}>
              Dashly works for shops, pharmacies, food vendors and any business that
              dispatches parcels regularly. Multi-stop, scheduled pickups, and simple
              bulk booking, all in one place.
            </p>
            <p className={`body ${styles.sublead}`}>
              Business accounts and volume pricing are coming at launch.
              Join the waitlist and tell us about your operation.
            </p>

            <div className={styles.highlights} aria-label="Business account benefits">
              <div className={styles.highlightItem}>
                <span className={styles.highlightValue}>Multi-stop</span>
                <span className={styles.highlightLabel}>Batched route dispatch</span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightValue}>PIN verified</span>
                <span className={styles.highlightLabel}>Proof of handoff</span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightValue}>MoMo &amp; billing</span>
                <span className={styles.highlightLabel}>Flexible settlement</span>
              </div>
            </div>
          </FadeUp>

          <StaggerList className={styles.useCaseGrid} role="list" stagger={0.08}>
            {useCases.map((u) => (
              <StaggerItem key={u.title} className={styles.useCase} role="listitem" hoverY={-3}>
                <div className={styles.cardMedia}>
                  <img
                    src={u.image}
                    alt={u.imageAlt}
                    className={styles.cardImg}
                    style={{ objectPosition: u.imagePosition }}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardTitleRow}>
                    <div className={styles.cardIcon} aria-hidden="true">
                      {u.icon}
                    </div>
                    <h3 className={`heading-sm ${styles.cardTitle}`}>{u.title}</h3>
                  </div>
                  <p className={styles.cardDesc}>{u.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </div>
    </section>
  );
}
