import EditorialPage from '../../components/EditorialPage/EditorialPage';
import styles from '../../components/EditorialPage/EditorialPage.module.css';

export const metadata = {
  title: 'About Us | Dashly',
  description:
    'Learn why we are building Dashly in Sekondi-Takoradi with employed riders, electric bikes, and reliable local delivery.',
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
    heading: 'Electric bikes and employed riders',
    paragraphs: [
      'Instead of relying on random gig riders, every Dashly rider is employed, trained, and verified by our team. They ride electric bikes built for city streets, so trips stay quiet, clean, and consistent.',
      'Every order comes with live map tracking, clear distance pricing before you pay, and a four digit PIN so your parcel is only handed over to the right person.',
    ],
  },
  {
    heading: 'Built for local businesses too',
    paragraphs: [
      'Shops, pharmacies, and food vendors keep cities moving, and they deserve delivery they can count on every day without hiring their own dispatch rider.',
      'Whether you send one parcel a week or dozens of orders a day, you can pay with Mobile Money or cash and track every dropoff in one place.',
    ],
  },
  {
    heading: 'Starting here, growing thoughtfully',
    paragraphs: [
      'We are launching first in Sekondi-Takoradi so we can get the service right in our own backyard before expanding to Accra, Kumasi, and beyond.',
    ],
    footer: (
      <p>
        Have a question or want to partner ahead of launch? Write to us at{' '}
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
      lead="Dashly is a delivery service launching in Sekondi-Takoradi, Ghana. We pair employed riders on electric bikes with simple booking and honest pricing."
      sections={sections}
      cta={{
        heading: 'Want early access at launch?',
        desc: 'Join the waitlist and we will message you the moment we go live.',
        href: '/#hero-waitlist',
        label: 'Join the waitlist',
      }}
    />
  );
}
