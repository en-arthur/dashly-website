import EditorialPage from '../../components/EditorialPage/EditorialPage';
import styles from '../../components/EditorialPage/EditorialPage.module.css';

export const metadata = {
  title: 'About Us | Dashly Delivery',
  description:
    'Learn how Dashly delivers across Sekondi-Takoradi with employed, ID-verified riders on motorcycles and transparent local pricing.',
};

const sections = [
  {
    heading: 'Why we started Dashly',
    paragraphs: [
      'Sending something across town should not take ten phone calls or guesswork about where the rider is. Too many local deliveries fall apart over unclear pricing, missed landmarks, and zero accountability when a parcel goes missing.',
      'We started Dashly in Sekondi-Takoradi to make everyday delivery calm and predictable for anyone sending a package, a meal, or a customer order.',
    ],
  },
  {
    heading: 'Motorcycles and employed riders',
    paragraphs: [
      'Instead of relying on unverified gig riders, every Dashly rider is employed, trained, and ID-verified by our team. They ride motorcycles built for city streets, so trips stay agile, fast, and consistent.',
      'Every order comes with live map tracking, clear distance pricing before you pay, and a four-digit PIN so your parcel is only handed over to the right person.',
    ],
  },
  {
    heading: 'Built for local businesses too',
    paragraphs: [
      'Shops, pharmacies, and food vendors keep cities moving, and they deserve delivery they can count on every day without hiring their own dispatch rider.',
      'Whether you send one parcel a week or dozens of orders a day, you can pay with Mobile Money or cash, schedule multi-stop routes, or integrate directly with our API.',
    ],
  },
  {
    heading: 'Starting here, growing thoughtfully',
    paragraphs: [
      'We operate across Sekondi-Takoradi first so we can deliver dependable everyday service in our own backyard before expanding to Accra, Kumasi, and beyond.',
    ],
    footer: (
      <p>
        Have a question or want to set up a business account? Write to us at{' '}
        <a href="mailto:hello@dashly.com.gh" className={styles.inlineLink}>
          hello@dashly.com.gh
        </a>
        .
      </p>
    ),
  },
];

export default function AboutPage() {
  return (
    <EditorialPage
      chip="About us"
      title="Built to make local delivery feel effortless."
      lead="Dashly is a delivery service operating in Sekondi-Takoradi, Ghana. We pair employed riders on motorcycles with simple booking and honest pricing."
      sections={sections}
      cta={{
        heading: 'Ready to send a parcel?',
        desc: 'Book a delivery across Sekondi-Takoradi in seconds.',
        href: '/#book',
        label: 'Book a delivery',
      }}
    />
  );
}
