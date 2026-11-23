import { describe, it, expect } from 'vitest';
import nextConfig from '@/../next.config';

describe('Next.js 301 Permanent Redirects Configuration', () => {
  it('defines 301 redirects for all retired legacy routes to the 3-page structure', async () => {
    expect(nextConfig.redirects).toBeDefined();
    if (!nextConfig.redirects) return;

    const redirects = await nextConfig.redirects();
    expect(redirects.length).toBeGreaterThan(0);

    const redirectMap = new Map(redirects.map((r) => [r.source, r.destination]));

    // Check key route migrations
    expect(redirectMap.get('/services')).toBe('/how-it-works');
    expect(redirectMap.get('/services/compounding')).toBe('/how-it-works#compounding');
    expect(redirectMap.get('/services/transfer')).toBe('/how-it-works#transfer');
    expect(redirectMap.get('/services/delivery')).toBe('/how-it-works#delivery');
    expect(redirectMap.get('/services/medication-sync')).toBe('/how-it-works#sync');
    expect(redirectMap.get('/services/screenings')).toBe('/how-it-works#consultation');
    expect(redirectMap.get('/services/:slug*')).toBe('/how-it-works');
    expect(redirectMap.get('/insurance-savings')).toBe('/how-it-works#insurance');
    expect(redirectMap.get('/faq')).toBe('/how-it-works#faqs');
    expect(redirectMap.get('/contact')).toBe('/about#location-hours');

    // Verify all are permanent (301)
    for (const r of redirects) {
      expect(r.permanent).toBe(true);
    }
  });
});
