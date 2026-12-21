import EditorialPage from '../../components/EditorialPage/EditorialPage';
import styles from '../../components/EditorialPage/EditorialPage.module.css';

export const metadata = {
  title: 'Terms of Service | Dashly Delivery',
  description:
    'Terms of Service governing same-day, scheduled, and business delivery services provided by Dashly in Ghana.',
};

const sections = [
  {
    heading: 'Using Dashly',
    paragraphs: [
      'Dashly provides on-demand, scheduled, and multi-stop motorcycle delivery services in Sekondi-Takoradi, Ghana. By booking a delivery, receiving a parcel, or integrating with our Business or API tools, you agree to these Terms of Service.',
      'You must be at least 18 years old to place an order or maintain a business account. Please provide accurate pickup and dropoff addresses or local landmarks, along with reachable phone numbers for both sender and recipient, so our riders can complete your delivery without delay.',
    ],
  },
  {
    heading: 'Booking, pricing, and payment',
    paragraphs: [
      'Fares are calculated from a base fee plus distance, along with any applicable multi-stop or waiting charges. You will always see the full price breakdown before confirming an order.',
      'You can pay using MTN Mobile Money (MoMo), Telecel Cash, or cash on pickup. Approved business accounts may settle orders on agreed invoicing or billing schedules. All fares are quoted in Ghana Cedis (GHS).',
    ],
  },
  {
    heading: 'Cancellations and changes',
    paragraphs: [
      'You may cancel an order free of charge before a rider is dispatched or arrives at the pickup location. If you cancel after a rider has already arrived at pickup, or if pickup details cannot be fulfilled after reasonable waiting time, a call-out or cancellation fee may apply.',
      'Once a parcel has been collected, route changes or dropoff redirects depend on rider availability and may adjust the distance fare.',
    ],
  },
  {
    heading: 'What you can and cannot send',
    paragraphs: [
      'You are responsible for packing items securely so they can travel safely inside a motorcycle delivery box. We carry everyday parcels, documents, retail goods, groceries, pharmacy items, and packaged meals within safe size and weight limits.',
      'You may not send anything illegal, hazardous, or restricted under Ghanaian law, including:',
    ],
    items: [
      'Firearms, ammunition, weapons, fireworks, explosives, or flammable liquids and gases',
      'Narcotics, controlled substances, or illegal goods',
      'Stolen property, counterfeit items, or goods requiring special government transport permits',
      'Cash, bullion, bearer financial instruments, or live animals',
      'Unsealed liquids, hazardous chemicals, or fragile items packed without protective cushioning',
    ],
  },
  {
    heading: 'PIN confirmation and unavailable recipients',
    paragraphs: [
      'Each delivery includes a unique 4-digit delivery PIN. Share that PIN only with the person authorised to receive the parcel. Once the recipient provides or enters the PIN at handoff, the delivery is marked complete.',
      'If our rider arrives at the dropoff location and cannot reach the recipient after waiting and calling, we will attempt to reach you or your listed alternative contact. If delivery still cannot be completed, the parcel will be returned to the pickup address and a return fee may apply.',
    ],
  },
  {
    heading: 'Parcel cover, claims, and liability',
    paragraphs: [
      'Eligible parcels are covered against direct physical loss or damage while in Dashly’s custody, up to the standard parcel cover limit displayed at booking.',
      'Dashly is not liable for damage caused by inadequate packaging, natural spoilage of perishable food or flowers, prohibited items sent in breach of these terms, or delays caused by severe weather, road closures, or events beyond our reasonable control.',
      'To report a lost or damaged parcel, contact hello@dashly.com.gh with your order ID and supporting photos within 48 hours of the scheduled delivery time.',
    ],
  },
  {
    heading: 'Business accounts and API usage',
    paragraphs: [
      'Businesses and developers connecting to Dashly via our REST API or webhooks must keep API credentials confidential, validate webhook signatures, and use the service only for legitimate delivery operations. We may suspend API keys or business access if misuse, fraud, or excessive automated abuse is detected.',
    ],
  },
  {
    heading: 'Governing law and updates',
    paragraphs: [
      'These Terms of Service are governed by the laws of the Republic of Ghana. We may update these terms as we add features or expand to new cities; continued use of Dashly after an update constitutes acceptance of the revised terms.',
    ],
    footer: (
      <p>
        Questions or claims? Reach our team at{' '}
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
      lead="Written in plain English so you know how Dashly works, what you can expect from our riders, and what we ask of senders and businesses."
      updated="Last updated: December 2026"
      sections={sections}
      cta={{
        heading: 'Looking for how we handle your data?',
        desc: 'Read our Privacy Policy for details on how we protect your information.',
        href: '/privacy',
        label: 'Read Privacy Policy',
      }}
    />
  );
}
