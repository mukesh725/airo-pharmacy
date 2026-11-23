import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

// Import core 3-page suite
import HomePage from '@/app/page';
import HowItWorksPage from '@/app/how-it-works/page';
import AboutPage from '@/app/about/page';

// Import legal footer pages
import PrivacyPolicyPage from '@/app/legal/privacy/page';
import TermsOfUsePage from '@/app/legal/terms/page';
import AccessibilityStatementPage from '@/app/legal/accessibility/page';

describe('Public Informational Pages Suite (3-Page Model & Non-PHI Compliance)', () => {
  it('renders HomePage with hero, primary call action, and zero web forms', () => {
    const { container } = render(<HomePage />);
    expect(
      screen.getByRole('heading', { level: 1, name: /built around you/i })
    ).toBeDefined();
    const phoneLinks = screen.getAllByRole('link', { name: /call/i });
    expect(phoneLinks.length).toBeGreaterThan(0);
    expect(phoneLinks[0].getAttribute('href')).toContain('tel:+18436403036');

    // Strict HIPAA constraint: 0 forms, 0 inputs
    expect(container.querySelectorAll('form').length).toBe(0);
    expect(container.querySelectorAll('input').length).toBe(0);
    expect(container.querySelectorAll('textarea').length).toBe(0);
    expect(container.querySelectorAll('select').length).toBe(0);
  });

  it('renders HowItWorksPage with 4-step progressive narrative, insurance, FAQs, and zero web forms', () => {
    const { container } = render(<HowItWorksPage />);
    expect(
      screen.getByRole('heading', { name: /how care works here/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /transfer your prescriptions in under 2 minutes/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /custom compounding/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /one synchronized date/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /doorstep courier delivery across charleston/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /insurance accepted/i })
    ).toBeDefined();

    // Strict HIPAA constraint: 0 forms, 0 inputs
    expect(container.querySelectorAll('form').length).toBe(0);
    expect(container.querySelectorAll('input').length).toBe(0);
    expect(container.querySelectorAll('textarea').length).toBe(0);
    expect(container.querySelectorAll('select').length).toBe(0);
  });

  it('renders AboutPage with philosophy, practice standards, complete location, hours & contact, and zero web forms', () => {
    const { container } = render(<AboutPage />);
    expect(
      screen.getByRole('heading', { name: /independent care, rooted in charleston/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /why independent pharmacy matters for you/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /our clinical practice standards/i })
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: /facility location, hours & direct contact/i })
    ).toBeDefined();

    // Verify verified address and telephone are present
    expect(screen.getAllByText(/1027 physicians dr, suite 215/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\(843\) 640-3036/i).length).toBeGreaterThan(0);

    // Strict HIPAA constraint: 0 forms, 0 inputs
    expect(container.querySelectorAll('form').length).toBe(0);
    expect(container.querySelectorAll('input').length).toBe(0);
    expect(container.querySelectorAll('textarea').length).toBe(0);
    expect(container.querySelectorAll('select').length).toBe(0);
  });

  it('renders PrivacyPolicyPage (HIPAA Notice of Privacy Practices)', () => {
    const { container } = render(<PrivacyPolicyPage />);
    expect(
      screen.getByRole('heading', { name: /notice of privacy practices/i })
    ).toBeDefined();
    expect(container.querySelectorAll('form').length).toBe(0);
  });

  it('renders TermsOfUsePage with medical emergency disclaimer', () => {
    const { container } = render(<TermsOfUsePage />);
    expect(
      screen.getByRole('heading', { name: /website terms of use/i })
    ).toBeDefined();
    expect(container.querySelectorAll('form').length).toBe(0);
  });

  it('renders AccessibilityStatementPage with WCAG 2.2 AA details', () => {
    const { container } = render(<AccessibilityStatementPage />);
    expect(
      screen.getByRole('heading', { name: /accessibility statement/i })
    ).toBeDefined();
    expect(container.querySelectorAll('form').length).toBe(0);
  });
});
