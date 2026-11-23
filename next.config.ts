import type { NextConfig } from 'next';

const isProduction = process.env.NODE_ENV === 'production';

// OWASP ASVS 5.0 Compliant Content Security Policy
// Strict Non-PHI Informational Storefront Policy
const cspHeader = `
  default-src 'self';
  script-src 'self' ${isProduction ? '' : "'unsafe-eval'"} 'unsafe-inline';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' data: blob:;
  font-src 'self' https://fonts.gstatic.com data:;
  object-src 'none';
  base-uri 'self';
  form-action 'none';
  frame-ancestors 'none';
  ${isProduction ? 'upgrade-insecure-requests;' : ''}
`.replace(/\s{2,}/g, ' ').trim();

const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false, // Suppress X-Powered-By
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/services',
        destination: '/how-it-works',
        permanent: true,
      },
      {
        source: '/services/compounding',
        destination: '/how-it-works#compounding',
        permanent: true,
      },
      {
        source: '/services/transfer',
        destination: '/how-it-works#transfer',
        permanent: true,
      },
      {
        source: '/services/delivery',
        destination: '/how-it-works#delivery',
        permanent: true,
      },
      {
        source: '/services/medication-sync',
        destination: '/how-it-works#sync',
        permanent: true,
      },
      {
        source: '/services/screenings',
        destination: '/how-it-works#consultation',
        permanent: true,
      },
      {
        source: '/services/:slug*',
        destination: '/how-it-works',
        permanent: true,
      },
      {
        source: '/insurance-savings',
        destination: '/how-it-works#insurance',
        permanent: true,
      },
      {
        source: '/faq',
        destination: '/how-it-works#faqs',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/about#location-hours',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

