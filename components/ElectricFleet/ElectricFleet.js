'use client';

import styles from './ElectricFleet.module.css';
import { FadeUp, StaggerItem, StaggerList } from '../Motion/MotionPrimitives';

export default function ElectricFleet() {
  return (
    <section className={styles.section} aria-labelledby="fleet-heading">
      <div className="container">
        <div className={styles.inner}>
          <FadeUp className={styles.text}>
            <span className="chip" style={{ background: 'var(--gray-800)', color: 'var(--text-on-dark)' }}>
              Our fleet
            </span>
            <h2 id="fleet-heading" className="heading-lg" style={{ marginTop: 'var(--sp-6)', color: 'var(--text-on-dark)' }}>
              Motorcycles.<br />Employed riders.
            </h2>
            <p className="body" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-4)', maxWidth: '480px' }}>
              Every Dashly rider is employed, not a freelancer. They ride motorcycles, so
              deliveries are faster and more consistent in city traffic.
            </p>
            <p className="body" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-4)', maxWidth: '480px' }}>
              Riders are trained, ID-verified and tracked throughout each delivery.
              You know who is carrying your parcel.
            </p>

            <div className={styles.photoCard}>
              <img
                src="/images/fleet-rider.jpg"
                alt="Trained delivery rider with helmet and motorcycle ready for dispatch"
                className={styles.photoImg}
                loading="lazy"
              />
              <div className={styles.photoOverlay} aria-hidden="true" />
              <div className={styles.photoCaption}>
                <span className={styles.photoDot} aria-hidden="true" />
                <span>ID-verified riders · Motorcycle fleet</span>
              </div>
            </div>
          </FadeUp>

          <StaggerList className={styles.cards} stagger={0.1}>
            <StaggerItem className={styles.featureCard} hoverY={-2}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <p className="label" style={{ color: 'var(--text-on-dark)', marginTop: 'var(--sp-3)' }}>Motorcycles</p>
              <p className="caption" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-1)' }}>
                Agile, reliable, and built to manoeuvre through traffic.
              </p>
            </StaggerItem>

            <StaggerItem className={styles.featureCard} hoverY={-2}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <polyline points="16 11 18 13 22 9"/>
                </svg>
              </div>
              <p className="label" style={{ color: 'var(--text-on-dark)', marginTop: 'var(--sp-3)' }}>Employed riders</p>
              <p className="caption" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-1)' }}>
                Trained, ID-verified, and accountable on every delivery.
              </p>
            </StaggerItem>

            <StaggerItem className={styles.featureCard} hoverY={-2}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <p className="label" style={{ color: 'var(--text-on-dark)', marginTop: 'var(--sp-3)' }}>Insured parcels</p>
              <p className="caption" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-1)' }}>
                Every order is covered against loss or damage in transit.
              </p>
            </StaggerItem>
          </StaggerList>
        </div>
      </div>
    </section>
  );
}
