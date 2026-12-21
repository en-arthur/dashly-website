'use client';

import { useState } from 'react';
import styles from './FinalCTA.module.css';
import BookingModal from '../BookingModal/BookingModal';
import { FadeUp } from '../Motion/MotionPrimitives';

export default function FinalCTA() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="book" className={styles.section} aria-labelledby="cta-heading">
        <div className="container">
          <div className={styles.inner}>
            <FadeUp className={styles.text}>
              <span className="chip" style={{ background: 'var(--gray-800)', color: 'var(--text-on-dark)' }}>
                Ready when you are
              </span>
              <h2 id="cta-heading" className="heading-lg" style={{ color: 'var(--text-on-dark)', marginTop: 'var(--sp-6)' }}>
                Ready to send a parcel<br />or item with Dashly Delivery?
              </h2>
              <p className="body" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-4)', maxWidth: '440px' }}>
                Book an express or scheduled motorcycle delivery across Sekondi-Takoradi,
                pay with Mobile Money or cash, and track your rider live.
              </p>
            </FadeUp>

            <FadeUp className={styles.ctaCard} delay={0.1}>
              <h3 className="heading-sm" style={{ color: 'var(--text-on-dark)' }}>
                Start a delivery
              </h3>
              <p className="caption" style={{ color: 'var(--text-on-dark-secondary)', marginTop: 'var(--sp-2)' }}>
                Upfront distance pricing &middot; 4-digit PIN handoff &middot; Employed, ID-verified riders
              </p>
              <div className={styles.ctaActions}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalOpen(true)}
                >
                  Book a delivery
                </button>
                <a
                  href="mailto:hello@dashly.com.gh"
                  className={`btn ${styles.darkGhostBtn}`}
                >
                  Email hello@dashly.com.gh
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
