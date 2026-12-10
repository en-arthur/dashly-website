import EditorialPage from '../../components/EditorialPage/EditorialPage';
import styles from '../../components/EditorialPage/EditorialPage.module.css';

export const metadata = {
  title: 'Privacy Policy | Dashly',
  description:
    'How Dashly collects, uses, and protects your phone number and delivery details.',
};

const sections = [
  {
    heading: 'What we collect right now',
    paragraphs: [
      'While Dashly is in pre launch, the only personal information we ask for on this website is your phone number when you join the waitlist.',
    ],
  },
  {
    heading: 'What we collect when deliveries go live',
    paragraphs: [
      'Once you book deliveries with Dashly, we only collect what we need to pick up, track, and safely hand over your parcel:',
    ],
    items: [
      'Your name and phone number, plus the recipient phone number for delivery PIN verification',
      'Pickup and dropoff addresses or local landmarks',
      'Payment details needed to process Mobile Money (MoMo), Telecel Cash, or cash settlements',
      'Order history and support messages if you reach out for help',
    ],
  },
  {
    heading: 'How we use your information',
    paragraphs: [
      'During the waitlist, we only use your phone number to let you know when Dashly launches in Sekondi-Takoradi or when early access opens for your area. No spam.',
      'Once live, we use your details to dispatch riders, share live tracking links, verify delivery PINs, process payments, and resolve support issues.',
    ],
  },
  {
    heading: 'Who we share it with',
    paragraphs: [
      'We never sell your personal information. We only share the details strictly required to complete your delivery, such as giving your assigned rider the pickup landmark and contact number, or working with trusted payment and messaging providers.',
    ],
  },
  {
    heading: 'Keeping your data safe and your choices',
    paragraphs: [
      'We limit access to customer information to team members and systems that need it to run the service. You can ask us at any time to update or delete your waitlist phone number or account details.',
    ],
    footer: (
      <p>
        To request a copy or deletion of your data, email us at{' '}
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
      lead="We respect your inbox and your privacy. Here is what we collect, why we need it, and how you stay in control."
      updated="Last updated: December 2026"
      sections={sections}
      cta={{
        heading: 'Want to review our service rules?',
        desc: 'Check our Terms of Service for booking and delivery guidelines.',
        href: '/terms',
        label: 'Read Terms of Service',
      }}
    />
  );
}
