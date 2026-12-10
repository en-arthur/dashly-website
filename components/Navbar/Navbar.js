'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Navbar.module.css';
import WaitlistModal from '../WaitlistModal/WaitlistModal';
import { EASE_OUT } from '../Motion/MotionPrimitives';

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} role="banner">
        <div className={`container ${styles.inner}`}>
          {/* Wordmark */}
          <Link href="/" className={styles.wordmark} onClick={closeMenu} aria-label="Dashly home">
            <img
              src="/images/brand/dashly-logo-horizontal-dark.png"
              alt="Dashly"
              className={styles.logoImg}
            />
          </Link>

          {/* Desktop nav */}
          <nav className={styles.nav} aria-label="Primary navigation">
            <Link href="/#how-it-works" className={styles.navLink}>How it works</Link>
            <Link href="/#business" className={styles.navLink}>Business</Link>
            <Link href="/#developers" className={styles.navLink}>Developers</Link>
            <Link href="/#faq" className={styles.navLink}>FAQ</Link>
          </nav>

          {/* CTA */}
          <button
            className={`btn btn-primary btn-sm ${styles.cta}`}
            onClick={() => setModalOpen(true)}
          >
            Join the waitlist
          </button>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              className={styles.mobileMenu}
              role="dialog"
              aria-label="Navigation menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              style={{ overflow: 'hidden' }}
            >
              <nav className={styles.mobileNav} aria-label="Mobile navigation">
                <Link href="/#how-it-works" className={styles.mobileNavLink} onClick={closeMenu}>How it works</Link>
                <Link href="/#business" className={styles.mobileNavLink} onClick={closeMenu}>Business</Link>
                <Link href="/#developers" className={styles.mobileNavLink} onClick={closeMenu}>Developers</Link>
                <Link href="/#faq" className={styles.mobileNavLink} onClick={closeMenu}>FAQ</Link>
                <button
                  className={`btn btn-primary ${styles.mobileCta}`}
                  onClick={() => { closeMenu(); setModalOpen(true); }}
                >
                  Join the waitlist
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <WaitlistModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
