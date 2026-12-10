import { Inter } from 'next/font/google';
import './globals.css';
import { MotionProvider } from '../components/Motion/MotionPrimitives';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Dashly — Same-Day & Express Delivery',
  description:
    'Dashly is a delivery service launching in Sekondi-Takoradi, Ghana. Join the waitlist to be first when we go live.',
  openGraph: {
    title: 'Dashly — Same-Day & Express Delivery',
    description:
      'Delivery service launching in Sekondi-Takoradi. Join the waitlist.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
