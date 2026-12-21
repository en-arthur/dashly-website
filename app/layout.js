import { Inter } from 'next/font/google';
import './globals.css';
import { MotionProvider } from '../components/Motion/MotionPrimitives';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL('https://dashly.com.gh'),
  title: 'Dashly Delivery | Same-Day & Express Delivery',
  description:
    'Fast, reliable same-day and express motorcycle delivery in Sekondi-Takoradi, Ghana. Book in seconds, pay with MoMo or cash, and track your rider live.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Dashly Delivery | Same-Day & Express Delivery',
    description:
      'Same-day and express parcel, food, and business delivery across Sekondi-Takoradi, Ghana.',
    url: '/',
    siteName: 'Dashly Delivery',
    type: 'website',
    images: [
      {
        url: '/images/brand/dashly-logo-stacked-dark.jpg',
        width: 951,
        height: 708,
        alt: 'Dashly delivery service logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dashly Delivery | Same-Day & Express Delivery',
    description:
      'Same-day and express parcel, food, and business delivery across Sekondi-Takoradi, Ghana.',
    images: ['/images/brand/dashly-logo-stacked-dark.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
