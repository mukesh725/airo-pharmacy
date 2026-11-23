import { describe, it, expect } from 'vitest';
import nextConfig from '@/../next.config';

describe('Security Headers Configuration (OWASP ASVS 5.0 V13)', () => {
  it('defines headers function in next.config.ts', () => {
    expect(nextConfig.headers).toBeDefined();
    expect(typeof nextConfig.headers).toBe('function');
  });

  it('exports ASVS compliant headers for all routes', async () => {
    if (!nextConfig.headers) return;
    const headerConfig = await nextConfig.headers();
    const globalRoute = headerConfig.find((item) => item.source === '/:path*');

    expect(globalRoute).toBeDefined();
    const headers = globalRoute!.headers;

    const findHeader = (name: string) =>
      headers.find((h) => h.key.toLowerCase() === name.toLowerCase());

    // 1. Content Security Policy
    const csp = findHeader('Content-Security-Policy');
    expect(csp).toBeDefined();
    expect(csp!.value).toContain("default-src 'self'");
    expect(csp!.value).toContain("frame-ancestors 'none'");
    expect(csp!.value).toContain("object-src 'none'");

    // 2. HSTS
    const hsts = findHeader('Strict-Transport-Security');
    expect(hsts).toBeDefined();
    expect(hsts!.value).toContain('max-age=63072000');
    expect(hsts!.value).toContain('includeSubDomains');

    // 3. X-Content-Type-Options
    const contentTypeOptions = findHeader('X-Content-Type-Options');
    expect(contentTypeOptions).toBeDefined();
    expect(contentTypeOptions!.value).toBe('nosniff');

    // 4. X-Frame-Options
    const frameOptions = findHeader('X-Frame-Options');
    expect(frameOptions).toBeDefined();
    expect(frameOptions!.value).toBe('DENY');

    // 5. Referrer Policy
    const referrerPolicy = findHeader('Referrer-Policy');
    expect(referrerPolicy).toBeDefined();
    expect(referrerPolicy!.value).toBe('strict-origin-when-cross-origin');
  });

  it('disables x-powered-by header in Next.js', () => {
    expect(nextConfig.poweredByHeader).toBe(false);
  });
});

