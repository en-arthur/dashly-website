'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './WaitlistModal.module.css';
import WaitlistForm from '../WaitlistForm/WaitlistForm';
import { EASE_OUT } from '../Motion/MotionPrimitives';

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function WaitlistModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement;
    dialogRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      previous?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          role="presentation"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <motion.div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
          >
            <div className={styles.header}>
              <div className={styles.headerBrand}>
                <img
                  src="/images/brand/dashly-icon-mark.png"
                  alt=""
                  aria-hidden="true"
                  className={styles.brandMark}
                />
                <div>
                  <p className="caption" style={{ color: 'var(--text-secondary)' }}>Coming soon to Sekondi-Takoradi</p>
                  <h2 id="modal-title" className="heading-sm" style={{ marginTop: '2px' }}>Join the waitlist</h2>
                </div>
              </div>
              <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
                <CloseIcon />
              </button>
            </div>
            <div className={styles.body}>
              <WaitlistForm id="modal-waitlist" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
