'use client';

import { useState } from 'react';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'How does pricing work?',
    a: 'Pricing is distance-based. You pay a base fee plus a charge per kilometre. Before you confirm any order, you will see the full price breakdown — base fee, distance charge, and any applicable extras. There are no hidden fees.',
  },
  {
    q: 'Which payment methods are accepted?',
    a: 'You can pay with MTN Mobile Money (MoMo), Telecel Cash, or cash on pickup. No debit or credit card is required. Business accounts will have additional billing options.',
  },
  {
    q: 'What is a delivery PIN?',
    a: 'When you place an order, Dashly generates a unique 4-digit PIN. Share it with the person receiving your parcel. When the rider arrives, the recipient enters the PIN in the app to confirm delivery. This prevents parcels from being left with the wrong person.',
  },
  {
    q: 'What can I send with Dashly?',
    a: 'Most everyday parcels — documents, packaged food, clothing, small goods, and pharmacy items. We do not carry items that are illegal, dangerous, or that require special permits (such as firearms, flammable liquids, or controlled substances). If you are unsure, contact us before booking.',
  },
  {
    q: 'What happens if the recipient is unavailable?',
    a: 'The rider will wait a few minutes and attempt to call. If the recipient cannot be reached, the parcel is returned to the pickup address and you will be notified. A return fee may apply. You can also set an alternative contact when booking.',
  },
];

function FAQItem({ id, faq, isOpen, onToggle }) {
  const answerId = `faq-answer-${id}`;
  const buttonId = `faq-question-${id}`;

  return (
    <div className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
      <button
        id={buttonId}
        type="button"
        className={styles.question}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
      >
        <span className={styles.questionText}>{faq.q}</span>
        <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      {isOpen && (
        <div
          id={answerId}
          role="region"
          aria-labelledby={buttonId}
          className={styles.answer}
        >
          <p className={styles.answerText}>{faq.a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section" aria-labelledby="faq-heading">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.head}>
            <span className="chip chip-neutral">FAQ</span>
            <h2 id="faq-heading" className={`heading-lg ${styles.heading}`}>
              Common questions
            </h2>
            <p className={`body ${styles.sub}`}>
              Everything you need to know about pricing, payments, and deliveries with Dashly.
            </p>
            <div className={styles.contactCard}>
              <p className={styles.contactTitle}>Still have a question?</p>
              <p className={styles.contactDesc}>
                Reach out to our team before launch at{' '}
                <a href="mailto:hello@dashly.com.gh" className={styles.contactLink}>
                  hello@dashly.com.gh
                </a>
                .
              </p>
            </div>
          </div>

          <div className={styles.list}>
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.q}
                id={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
