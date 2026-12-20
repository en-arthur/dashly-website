import EditorialPage from '../../components/EditorialPage/EditorialPage';
import styles from '../../components/EditorialPage/EditorialPage.module.css';

export const metadata = {
  title: 'Terms of Service | Dashly',
  description:
    'Plain language Terms of Service for using the Dashly waitlist and delivery service in Ghana.',
};

const sections = [
  {
    heading: 'Using Dashly',
    paragraphs: [
      'Dashly is preparing to launch fast, on-demand and scheduled delivery in Sekondi-Takoradi, Ghana. By joining our waitlist or booking a delivery once we go live, you agree to these terms.',
      'Please give accurate phone numbers, pickup details, and dropoff directions so our riders can reach you without delays.',
    ],
  },
  {
    heading: 'The waitlist',
    paragraphs: [
      'Leaving your phone number on our website puts you on the early access list. Signing up does not lock in a delivery contract or guarantee immediate availability in your area on day one.',
    ],
  },
  {
    heading: 'Booking and pricing',
    paragraphs: [
      'When deliveries launch, fares are calculated from a base fee plus distance. You will always see the full price breakdown before you confirm your order.',
      'You can pay using MTN Mobile Money (MoMo), Telecel Cash, or cash on pickup. Business accounts may have separate billing arrangements.',
    ],
  },
  {
    heading: 'What you can and cannot send',
    paragraphs: [
      'You are responsible for packing items safely so they can travel securely on an electric bike. We carry everyday parcels, documents, groceries, pharmacy items, and packaged meals.',
      'You may not send anything illegal, hazardous, or restricted under Ghanaian law, including:',
    ],
    items: [
      'Firearms, weapons, explosives, or flammable liquids',
      'Controlled substances or illegal goods',
      'Stolen property or items requiring special government permits',
    ],
  },
  {
    heading: 'PIN confirmation and unavailable recipients',
    paragraphs: [
      'Each order includes a four digit delivery PIN. Share that PIN only with the person meant to receive the parcel. Once the recipient enters the PIN, delivery is marked complete.',
      'If our rider arrives and cannot reach the recipient after waiting and calling, we will return the parcel to the pickup address and notify you. A return fee may apply.',
    ],
  },
  {
    heading: 'Parcel cover and limits',
    paragraphs: [
      'Orders are covered against loss or damage while in our care, subject to reasonable declared item limits that we will publish clearly in the app before launch. Normal wear from poor packaging is not covered.',
    ],
  },
  {
    heading: 'Questions or updates',
    paragraphs: [
      'We may update these terms as we roll out new features and expand to more cities. If you have questions about anything here, we are happy to clarify.',
    ],
    footer: (
      <p>
        Reach our team anytime at{' '}
        <a href="mailto:hello@dashly.com.gh" className={styles.inlineLink}>
          hello@dashly.com.gh
        </a>
        .
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <EditorialPage
      chip="Legal"
      title="Terms of Service"
      lead="Written in plain English so you know how Dashly works, what you can expect from us, and what we ask of you."
      updated="Last updated: December 2026"
      sections={sections}
      cta={{
        heading: 'Looking for how we handle your data?',
        desc: 'Read our brief Privacy Policy for details.',
        href: '/privacy',
        label: 'Read Privacy Policy',
      }}
    />
  );
}
