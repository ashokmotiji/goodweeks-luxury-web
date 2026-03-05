import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GoogleMapsProvider from '@/components/providers/GoogleMapsProvider';
import { config } from '@/lib/config';
import '@/styles/globals.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

// export const metadata: Metadata = {
//   title: {
//     default: config.siteName,
//     template: `%s | ${config.siteName}`,
//   },
//   description: 'Welcome to our company website.',
//   metadataBase: new URL(config.siteUrl),
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <GoogleMapsProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </GoogleMapsProvider>
        <ToastContainer />
      </body>
    </html>
  );
}
