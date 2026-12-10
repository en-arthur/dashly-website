import { Inter } from 'next/font/google';
import './globals.css';
import { MotionProvider } from '../components/Motion/MotionPrimitives';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Dashly | Same-Day & Express Delivery',
  description:
    'Dashly is a delivery service launching in Sekondi-Takoradi, Ghana. Join the waitlist to be first when we go live.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Dashly | Same-Day & Express Delivery',
    description:
      'Delivery service launching in Sekondi-Takoradi. Join the waitlist.',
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
