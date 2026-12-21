'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './BookingModal.module.css';
import { EASE_OUT } from '../Motion/MotionPrimitives';

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const DISPATCH_EMAIL = 'hello@dashly.com.gh';

function validatePhone(value) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return 'Phone number is required.';
  if (digits.length < 9 || digits.length > 15) {
    return 'Enter a valid phone number (9 to 15 digits).';
  }
  return null;
}

export default function BookingModal({ isOpen, onClose, initialMode = 'delivery' }) {
  const dialogRef = useRef(null);
  const [mode, setMode] = useState(initialMode);

  // Delivery request fields
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('MTN MoMo');
  const [notes, setNotes] = useState('');

  // Business / API fields
  const [orgName, setOrgName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Business multi-stop dispatch');
  const [businessDetails, setBusinessDetails] = useState('');

  const [error, setError] = useState(null);
  const [summary, setSummary] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError(null);
      setSummary(null);
      setCopied(false);
    }
  }, [isOpen, initialMode]);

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
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleDeliverySubmit = (e) => {
    e.preventDefault();
    if (!pickup.trim()) {
      setError('Enter a pickup address or local landmark.');
      return;
    }
    if (!dropoff.trim()) {
      setError('Enter a dropoff address or local landmark.');
      return;
    }
    const phoneErr = validatePhone(phone);
    if (phoneErr) {
      setError(phoneErr);
      return;
    }
    setError(null);

    const subject = `Dashly Delivery Request: ${pickup.trim()} to ${dropoff.trim()}`;
    const bodyLines = [
      'New Dashly delivery request (Sekondi-Takoradi)',
      '',
      `Pickup: ${pickup.trim()}`,
      `Dropoff: ${dropoff.trim()}`,
      `Contact phone: +233 ${phone.trim()}`,
      `Preferred payment: ${paymentMethod}`,
      notes.trim() ? `Parcel notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    const body = bodyLines.join('\n');
    const mailtoHref = `mailto:${DISPATCH_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSummary({ title: 'Delivery request ready', body, mailtoHref });
    window.location.href = mailtoHref;
  };

  const handleBusinessSubmit = (e) => {
    e.preventDefault();
    if (!orgName.trim()) {
      setError('Enter your business or developer name.');
      return;
    }
    if (!contactEmail.trim() || !contactEmail.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError(null);

    const subject = `Dashly ${inquiryType}: ${orgName.trim()}`;
    const bodyLines = [
      `Business / API request from ${orgName.trim()}`,
      '',
      `Inquiry type: ${inquiryType}`,
      `Reply email: ${contactEmail.trim()}`,
      businessDetails.trim() ? `Details: ${businessDetails.trim()}` : null,
    ].filter(Boolean);

    const body = bodyLines.join('\n');
    const mailtoHref = `mailto:${DISPATCH_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSummary({ title: 'Inquiry ready to send', body, mailtoHref });
    window.location.href = mailtoHref;
  };

  const handleCopySummary = async () => {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <motion.div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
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
                  <p className="caption" style={{ color: 'var(--text-secondary)' }}>
                    Sekondi-Takoradi dispatch
                  </p>
                  <h2 id="booking-modal-title" className="heading-sm" style={{ marginTop: '2px' }}>
                    {mode === 'business' ? 'Business & API access' : 'Book a delivery'}
                  </h2>
                </div>
              </div>
              <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
                <CloseIcon />
              </button>
            </div>

            <div className={styles.body}>
              <div className={styles.tabs} role="tablist" aria-label="Booking type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'delivery'}
                  className={`${styles.tab} ${mode === 'delivery' ? styles.tabActive : ''}`}
                  onClick={() => {
                    setMode('delivery');
                    setError(null);
                    setSummary(null);
                  }}
                >
                  Book a delivery
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'business'}
                  className={`${styles.tab} ${mode === 'business' ? styles.tabActive : ''}`}
                  onClick={() => {
                    setMode('business');
                    setError(null);
                    setSummary(null);
                  }}
                >
                  Business &amp; API
                </button>
              </div>

              {summary ? (
                <div className={styles.summaryBox} role="status" aria-live="polite">
                  <p className="form-success">
                    <CheckIcon />
                    {summary.title}
                  </p>
                  <p className="caption" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-2)' }}>
                    Your email app should open with these details addressed to{' '}
                    <a href={summary.mailtoHref} className={styles.inlineLink}>
                      {DISPATCH_EMAIL}
                    </a>
                    . You can also copy the details below.
                  </p>
                  <pre className={styles.summaryPre}>{summary.body}</pre>
                  <div className={styles.summaryActions}>
                    <a href={summary.mailtoHref} className="btn btn-primary btn-sm">
                      Open email app
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleCopySummary}
                    >
                      {copied ? 'Copied' : 'Copy details'}
                    </button>
                  </div>
                </div>
              ) : mode === 'delivery' ? (
                <form onSubmit={handleDeliverySubmit} className={styles.form} noValidate>
                  <div className="form-group">
                    <label htmlFor="booking-pickup" className="form-label">
                      Pickup address or landmark
                    </label>
                    <input
                      id="booking-pickup"
                      type="text"
                      placeholder="e.g. Market Circle, Takoradi"
                      value={pickup}
                      onChange={(e) => { setPickup(e.target.value); if (error) setError(null); }}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="booking-dropoff" className="form-label">
                      Dropoff address or landmark
                    </label>
                    <input
                      id="booking-dropoff"
                      type="text"
                      placeholder="e.g. Anaji Choice Mart"
                      value={dropoff}
                      onChange={(e) => { setDropoff(e.target.value); if (error) setError(null); }}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className={styles.twoCol}>
                    <div className="form-group">
                      <label htmlFor="booking-phone" className="form-label">
                        Phone number
                      </label>
                      <div className={styles.phoneWrap}>
                        <span className={styles.prefix}>+233</span>
                        <input
                          id="booking-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          placeholder="24 000 0000"
                          value={phone}
                          onChange={(e) => { setPhone(e.target.value); if (error) setError(null); }}
                          className={styles.phoneInput}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="booking-payment" className="form-label">
                        Payment method
                      </label>
                      <select
                        id="booking-payment"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="form-input"
                      >
                        <option value="MTN MoMo">MTN MoMo</option>
                        <option value="Telecel Cash">Telecel Cash</option>
                        <option value="Cash on pickup">Cash on pickup</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="booking-notes" className="form-label">
                      Parcel details <span className={styles.optional}>(optional)</span>
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      placeholder="e.g. Documents, hot meal, or fragile item"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="form-input"
                    />
                  </div>

                  {error && (
                    <p className="form-error" role="alert">
                      <AlertIcon />
                      {error}
                    </p>
                  )}

                  <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                    Send dispatch request
                  </button>
                </form>
              ) : (
                <form onSubmit={handleBusinessSubmit} className={styles.form} noValidate>
                  <div className="form-group">
                    <label htmlFor="biz-org" className="form-label">
                      Business or team name
                    </label>
                    <input
                      id="biz-org"
                      type="text"
                      placeholder="e.g. Takoradi Pharmacy"
                      value={orgName}
                      onChange={(e) => { setOrgName(e.target.value); if (error) setError(null); }}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="biz-email" className="form-label">
                      Work email
                    </label>
                    <input
                      id="biz-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={contactEmail}
                      onChange={(e) => { setContactEmail(e.target.value); if (error) setError(null); }}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="biz-type" className="form-label">
                      What do you need?
                    </label>
                    <select
                      id="biz-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="form-input"
                    >
                      <option value="Business multi-stop dispatch">Business multi-stop dispatch</option>
                      <option value="API credentials & sandbox access">API credentials &amp; sandbox access</option>
                      <option value="Both business account & API">Both business account &amp; API</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="biz-details" className="form-label">
                      Delivery volume or integration notes <span className={styles.optional}>(optional)</span>
                    </label>
                    <input
                      id="biz-details"
                      type="text"
                      placeholder="e.g. 25 daily orders, POS integration"
                      value={businessDetails}
                      onChange={(e) => setBusinessDetails(e.target.value)}
                      className="form-input"
                    />
                  </div>

                  {error && (
                    <p className="form-error" role="alert">
                      <AlertIcon />
                      {error}
                    </p>
                  )}

                  <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                    Request onboarding
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
