import EditorialPage from '../../components/EditorialPage/EditorialPage';
import styles from '../../components/EditorialPage/EditorialPage.module.css';

export const metadata = {
  title: 'Privacy Policy | Dashly Delivery',
  description:
    'How Dashly collects, uses, shares, and protects your personal and delivery information in Ghana.',
};

const sections = [
  {
    heading: 'Information we collect',
    paragraphs: [
      'When you book a delivery, receive a parcel, or contact our team, we collect only the information needed to pick up, track, and safely hand over your order:',
    ],
    items: [
      'Sender and recipient names and phone numbers for rider coordination and 4-digit delivery PIN verification',
      'Pickup and dropoff addresses, local landmarks, and delivery instructions',
      'Payment and transaction records for MTN Mobile Money (MoMo), Telecel Cash, cash settlements, or business invoicing',
      'Order history, delivery confirmation logs, and support messages when you contact us',
      'Basic technical and API logs (such as IP address, browser metadata, and webhook delivery status) to keep our platform reliable and secure',
    ],
  },
  {
    heading: 'How we use your information',
    paragraphs: [
      'We use your information strictly to run and improve Dashly’s delivery service: dispatching employed riders, calculating upfront fares, generating live tracking links, verifying 4-digit delivery PINs, processing payments, preventing fraud, and resolving customer support requests.',
      'We do not sell your personal information or flood your phone with unsolicited marketing messages.',
    ],
  },
  {
    heading: 'Who we share it with',
    paragraphs: [
      'We only share the minimum details necessary to complete your delivery or operate the service:',
    ],
    items: [
      'Your assigned Dashly rider receives the pickup and dropoff landmarks, delivery notes, and contact numbers needed to complete the trip',
      'Trusted payment, SMS, and cloud infrastructure providers processing transactions or sending delivery notifications on our behalf',
      'Regulators or law enforcement authorities when required by applicable Ghanaian law',
    ],
  },
  {
    heading: 'Data retention and security',
    paragraphs: [
      'We restrict access to customer and order records to team members and systems that need them to operate the service and support your deliveries.',
      'We keep order, payment, and support records only for as long as necessary to fulfil deliveries, resolve claims or disputes, and comply with tax and legal obligations in Ghana.',
    ],
  },
  {
    heading: 'Your rights and choices',
    paragraphs: [
      'You can contact us at any time to request access to the personal information we hold about you, ask us to correct inaccurate contact details, or request deletion of your data where we are not legally required to retain it.',
    ],
    footer: (
      <p>
        To submit a privacy request or ask a question, email us at{' '}
        <a href="mailto:hello@dashly.com.gh" className={styles.inlineLink}>
          hello@dashly.com.gh
        </a>
        .
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <EditorialPage
      chip="Legal"
      title="Privacy Policy"
      lead="We respect your privacy. Here is what information Dashly collects, why we need it to complete deliveries, and how you stay in control."
      updated="Last updated: December 2026"
      sections={sections}
      cta={{
        heading: 'Want to review our service rules?',
        desc: 'Check our Terms of Service for booking, pricing, and delivery guidelines.',
        href: '/terms',
        label: 'Read Terms of Service',
      }}
    />
  );
}
