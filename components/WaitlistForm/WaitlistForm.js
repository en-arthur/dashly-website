'use client';

import { useState } from 'react';
import styles from './WaitlistForm.module.css';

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

function validatePhone(value) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return 'Phone number is required.';
  if (digits.length < 9 || digits.length > 15) return 'Enter a valid phone number (9 to 15 digits).';
  return null;
}

export default function WaitlistForm({ dark = false, id = 'waitlist' }) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validatePhone(phone);
    if (err) { setError(err); return; }
    setError(null);
    setLoading(true);
    // Simulate async (replace with real API call)
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.successBox} role="status" aria-live="polite">
        <span className="form-success">
          <CheckIcon />
          You&rsquo;re on the list. We&rsquo;ll reach out when Dashly goes live in Sekondi-Takoradi.
        </span>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className={styles.form}
      noValidate
      aria-label="Join the Dashly waitlist"
    >
      <div className={styles.inputRow}>
        <div className={styles.inputWrap}>
          <label htmlFor={`phone-${id}`} className={`${styles.label} ${dark ? styles.labelDark : ''}`}>
            Phone number
          </label>
          <div className={styles.phoneInputWrap}>
            <span className={`${styles.prefix} ${error ? styles.prefixError : ''} ${dark ? styles.prefixDark : ''}`}>
              🇬🇭 +233
            </span>
            <input
              id={`phone-${id}`}
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="24 000 0000"
              value={phone}
              onChange={(e) => { setPhone(e.target.value); if (error) setError(null); }}
              className={`${styles.input} ${error ? styles.inputError : ''} ${dark ? styles.inputDark : ''}`}
              aria-describedby={error ? `phone-error-${id}` : `phone-hint-${id}`}
              aria-invalid={!!error}
              required
            />
          </div>
          {error ? (
            <p id={`phone-error-${id}`} className="form-error" role="alert">
              <AlertIcon />{error}
            </p>
          ) : (
            <p id={`phone-hint-${id}`} className={`form-hint ${dark ? styles.hintDark : ''}`}>
              We&rsquo;ll only use this to let you know when we launch.
            </p>
          )}
        </div>

        <button
          type="submit"
          className={`btn ${dark ? 'btn-secondary' : 'btn-primary'} ${styles.submitBtn}`}
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? 'Joining…' : 'Join waitlist'}
        </button>
      </div>
    </form>
  );
}
