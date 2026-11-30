import { test, expect } from '@playwright/test';

test.describe('AIRO Pharmacy 3-Page Public Storefront E2E Suite', () => {
  test('homepage renders hero, phone CTA, and 3-item navigation bar', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/AIRO Pharmacy/);

    // Main Hero Heading
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toContainText(/answers the phone/i);

    // Navigation links in desktop header: How switching works, Services, About us (visible at top in hero)
    const nav = page.getByRole('navigation', { name: /main navigation/i });
    await expect(nav.getByRole('link', { name: 'How switching works' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Services' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About us' })).toBeVisible();

    // Scroll down to verify sticky header stays visible and transitions
    await page.evaluate(() => window.scrollTo(0, 200));
    await expect(nav.getByRole('link', { name: 'How switching works' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Services' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About us' })).toBeVisible();

    // Check direct phone link
    const phoneLink = page.getByRole('link', { name: /call a pharmacist/i }).first();
    await expect(phoneLink).toHaveAttribute('href', 'tel:+18436403036');

    // Strict non-PHI constraint: Zero form inputs
    const inputs = await page.locator('input, textarea, select, form').count();
    expect(inputs).toBe(0);

    await page.waitForLoadState('networkidle');

    // Smooth scroll down to render all lazy elements cleanly before screenshot
    await page.evaluate(async () => {
      const header = document.querySelector('header');
      if (header) (header as HTMLElement).style.position = 'absolute';

      const totalHeight = document.body.scrollHeight;
      const step = 800;
      for (let y = 0; y < totalHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, totalHeight);
      await new Promise((r) => setTimeout(r, 200));
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 150));
    });

    await page.screenshot({ path: 'public/screenshots/home.png', fullPage: true });

    await page.evaluate(() => {
      const header = document.querySelector('header');
      if (header) (header as HTMLElement).style.position = '';
    });
  });

  test('how-it-works page renders 4-step progressive narrative, insurance, FAQs and zero forms', async ({ page }) => {
    await page.goto('/how-it-works');
    await expect(page).toHaveTitle(/How It Works/i);

    // Header Heading
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toContainText(/How Care Works Here/i);

    // Step 1: Transfer
    await expect(page.locator('#transfer')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Transfer Your Prescriptions in Under 2 Minutes/i })).toBeVisible();

    // Step 2: Compounding Lab
    await expect(page.locator('#compounding')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Precision USP <795> Custom Compounding/i })).toBeVisible();

    // Step 3: Refill Sync
    await expect(page.locator('#sync')).toBeVisible();
    await expect(page.getByRole('heading', { name: /One Synchronized Date/i })).toBeVisible();

    // Step 4: Local Delivery
    await expect(page.locator('#delivery')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Doorstep Courier Delivery Across Charleston/i })).toBeVisible();

    // Insurance & Pricing
    await expect(page.locator('#insurance')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Insurance Accepted/i })).toBeVisible();

    // FAQs
    await expect(page.locator('#faqs')).toBeVisible();
    await expect(page.getByText(/How do I transfer my prescriptions to AIRO Pharmacy\?/i)).toBeVisible();

    // Strict non-PHI constraint: Zero form inputs
    const inputs = await page.locator('input, textarea, select, form').count();
    expect(inputs).toBe(0);

    await page.waitForLoadState('networkidle');

    // Smooth scroll and screenshot
    await page.evaluate(async () => {
      const header = document.querySelector('header');
      if (header) (header as HTMLElement).style.position = 'relative';

      const totalHeight = document.body.scrollHeight;
      const step = 800;
      for (let y = 0; y < totalHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, totalHeight);
      await new Promise((r) => setTimeout(r, 200));
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 150));
    });

    await page.screenshot({ path: 'public/screenshots/how-it-works.png', fullPage: true });

    await page.evaluate(() => {
      const header = document.querySelector('header');
      if (header) (header as HTMLElement).style.position = '';
    });
  });

  test('about page renders philosophy, standards, West Ashley location & hours and zero forms', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveTitle(/About Us/i);

    // Header Heading
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toContainText(/Independent Care, Rooted in Charleston/i);

    // Philosophy
    await expect(page.locator('#philosophy')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Why Independent Pharmacy Matters for You/i })).toBeVisible();

    // Standards & Lab
    await expect(page.locator('#team-lab')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Our Clinical Practice Standards/i })).toBeVisible();

    // Location & Hours
    await expect(page.locator('#location-hours')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Facility Location, Hours & Direct Contact/i })).toBeVisible();
    await expect(page.getByText(/1027 Physicians Dr, Suite 215/i).first()).toBeVisible();
    await expect(page.getByText(/Mon–Fri: 9:00 AM – 6:00 PM/i)).toBeVisible();

    // Strict non-PHI constraint: Zero form inputs
    const inputs = await page.locator('input, textarea, select, form').count();
    expect(inputs).toBe(0);

    await page.waitForLoadState('networkidle');

    // Smooth scroll and screenshot
    await page.evaluate(async () => {
      const header = document.querySelector('header');
      if (header) (header as HTMLElement).style.position = 'relative';

      const totalHeight = document.body.scrollHeight;
      const step = 800;
      for (let y = 0; y < totalHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, totalHeight);
      await new Promise((r) => setTimeout(r, 200));
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 150));
    });

    await page.screenshot({ path: 'public/screenshots/about.png', fullPage: true });

    await page.evaluate(() => {
      const header = document.querySelector('header');
      if (header) (header as HTMLElement).style.position = '';
    });
  });

  test('legacy routes redirect properly to new 3-page structure', async ({ page }) => {
    // /services redirects to /how-it-works
    const resServices = await page.goto('/services');
    expect(page.url()).toContain('/how-it-works');

    // /contact redirects to /about#location-hours
    await page.goto('/contact');
    expect(page.url()).toContain('/about');

    // /insurance-savings redirects to /how-it-works#insurance
    await page.goto('/insurance-savings');
    expect(page.url()).toContain('/how-it-works');

    // /faq redirects to /how-it-works#faqs
    await page.goto('/faq');
    expect(page.url()).toContain('/how-it-works');
  });
});
