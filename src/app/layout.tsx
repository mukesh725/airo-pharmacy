import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { tokens } from '@/lib/tokens';

export const viewport: Viewport = {
  themeColor: '#D2202A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Airo Pharmacy | Independent pharmacy in West Ashley, Charleston',
  description:
    'A pharmacist who answers the phone. Prescription transfers in one call, prior authorization help, refill sync with free local delivery, and custom-made medicines in West Ashley.',
  keywords: [
    'Airo Pharmacy',
    'Charleston Pharmacy',
    'Compounding Pharmacy Charleston',
    'South Carolina Pharmacy',
    'Prescription Transfer',
    'Medication Packaging',
  ],
  authors: [{ name: 'Airo Pharmacy' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Airo Pharmacy | Independent pharmacy in West Ashley, Charleston',
    description:
      'A pharmacist who answers the phone. Prescription transfers in one call, prior authorization help, refill sync with free local delivery, and custom-made medicines in West Ashley.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Airo Pharmacy',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-seed-text-primary antialiased selection:bg-seed-red selection:text-white">
        {/* WCAG 2.2 AA Skip Link */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Global Navigation */}
        <Header />

        {/* Main Content Area */}
        <main id="main-content" className="flex-1 focus:outline-none">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}

