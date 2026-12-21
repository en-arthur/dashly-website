'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Developers.module.css';
import BookingModal from '../BookingModal/BookingModal';
import { EASE_OUT, FadeUp } from '../Motion/MotionPrimitives';

const capabilities = [
  {
    title: 'RESTful Dispatch API',
    desc: 'Quote fares, book single or multi-stop deliveries, and fetch live rider status from your backend.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: 'Signed Webhooks',
    desc: 'Receive HMAC-verified events for rider assignment, pickup, and 4-digit PIN delivery confirmation.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    title: 'Sandbox Mode',
    desc: 'Simulate rider movement, MoMo settlement, and PIN handoffs safely before going live.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
];

const codeTabs = [
  {
    id: 'order',
    label: 'Create order',
    method: 'POST',
    endpoint: '/v1/deliveries',
    code: `curl -X POST https://api.dashly.com.gh/v1/deliveries \\
  -H "Authorization: Bearer dsh_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "pickup": { "landmark": "Market Circle, Takoradi" },
    "dropoff": { "landmark": "Anaji Choice Mart" },
    "recipient_phone": "+233240000000",
    "payment_method": "momo",
    "require_pin": true
  }'`,
  },
  {
    id: 'quote',
    label: 'Get quote',
    method: 'POST',
    endpoint: '/v1/quotes',
    code: `{
  "currency": "GHS",
  "distance_km": 4.8,
  "base_fee": 12.00,
  "distance_fee": 10.00,
  "total": 22.00,
  "eta_minutes": 18,
  "expires_at": "2026-12-09T18:25:00Z"
}`,
  },
  {
    id: 'webhook',
    label: 'Webhook',
    method: 'EVENT',
    endpoint: 'delivery.confirmed',
    code: `{
  "event": "delivery.confirmed",
  "delivery_id": "del_01J9XK7M2Q",
  "status": "completed",
  "pin_verified": true,
  "rider": { "name": "Kwame A.", "vehicle": "motorcycle" },
  "confirmed_at": "2026-12-09T18:42:11Z"
}`,
  },
];

export default function Developers() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const current = codeTabs[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="developers" className={`section ${styles.section}`} aria-labelledby="developers-heading">
        <div className="container">
          <div className={styles.inner}>
            <FadeUp className={styles.text}>
              <span className="chip chip-neutral">Developers</span>
              <h2 id="developers-heading" className={`heading-lg ${styles.heading}`}>
                Build delivery right into your app.
              </h2>
              <p className={`body ${styles.lead}`}>
                Connect your online store, ordering platform, or POS directly to Dashly.
                Generate instant quotes, dispatch motorcycle riders, and track every
                PIN-verified handoff via webhooks.
              </p>

              <ul className={styles.capList} aria-label="Developer platform capabilities">
                {capabilities.map((cap) => (
                  <li key={cap.title} className={styles.capItem}>
                    <div className={styles.capIcon} aria-hidden="true">
                      {cap.icon}
                    </div>
                    <div>
                      <h3 className={styles.capTitle}>{cap.title}</h3>
                      <p className={styles.capDesc}>{cap.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className={styles.actions}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setModalOpen(true)}
                >
                  Request API access
                </button>
                <a
                  href="mailto:hello@dashly.com.gh?subject=Dashly%20API%20Support"
                  className="btn btn-secondary btn-sm"
                >
                  Talk to engineering
                </a>
              </div>
            </FadeUp>

            <FadeUp className={styles.codePanel} delay={0.1}>
              <div className={styles.codeTopbar}>
                <div className={styles.tabs} role="tablist" aria-label="API examples">
                  {codeTabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === idx}
                      className={`${styles.tab} ${activeTab === idx ? styles.tabActive : ''}`}
                      onClick={() => { setActiveTab(idx); setCopied(false); }}
                    >
                      {activeTab === idx && (
                        <motion.span
                          layoutId="dev-tab-pill"
                          className={styles.tabPill}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className={styles.tabLabel}>{tab.label}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopy}
                  aria-label="Copy code snippet"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  <div className={styles.endpointBar}>
                    <span className={styles.methodBadge}>{current.method}</span>
                    <code className={styles.endpointText}>{current.endpoint}</code>
                  </div>

                  <pre className={styles.pre}>
                    <code>{current.code}</code>
                  </pre>
                </motion.div>
              </AnimatePresence>
            </FadeUp>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialMode="business"
      />
    </>
  );
}
