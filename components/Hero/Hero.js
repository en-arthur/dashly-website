'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import BookingModal from '../BookingModal/BookingModal';
import PhoneMockup from '../PhoneMockup/PhoneMockup';
import { EASE_OUT } from '../Motion/MotionPrimitives';

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="hero" className={styles.hero} aria-labelledby="hero-headline">
        <div className={`container ${styles.inner}`}>
          {/* Text column */}
          <motion.div
            className={styles.text}
            variants={heroContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div className={styles.badge} variants={heroItem}>
              <span className="chip chip-active">Live in Sekondi-Takoradi</span>
            </motion.div>

            <motion.h1
              id="hero-headline"
              className={`display ${styles.headline}`}
              variants={heroItem}
            >
              Spot on,<br />every time.
            </motion.h1>

            <motion.p
              className={`body ${styles.sub}`}
              style={{ color: 'var(--text-secondary)' }}
              variants={heroItem}
            >
              Dashly delivers parcels, packages and food across Sekondi-Takoradi
              in minutes. Book in seconds, pay with MoMo or cash, and track your
              rider live.
            </motion.p>

            <motion.div className={styles.actions} variants={heroItem}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setModalOpen(true)}
              >
                Book a delivery
              </button>
              <Link href="/#how-it-works" className="btn btn-secondary">
                How it works
              </Link>
            </motion.div>

            <motion.p
              className="caption"
              style={{ color: 'var(--text-tertiary)', marginTop: 'var(--sp-4)' }}
              variants={heroItem}
            >
              Pay with MTN MoMo, Telecel Cash, or cash on pickup &middot; PIN-verified handoff
            </motion.p>
          </motion.div>

          {/* Mockup column */}
          <motion.div
            className={styles.mockupCol}
            aria-hidden="true"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT }}
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </section>

      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
