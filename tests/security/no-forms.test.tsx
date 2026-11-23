import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import HomePage from '@/app/page';

describe('Formless Architecture & Non-PHI Compliance (OWASP ASVS 5.0 V8)', () => {
  it('contains zero <form> elements on the homepage', () => {
    const { container } = render(<HomePage />);
    const forms = container.querySelectorAll('form');
    expect(forms.length).toBe(0);
  });

  it('contains zero text, email, or password <input> elements', () => {
    const { container } = render(<HomePage />);
    const inputs = container.querySelectorAll('input');
    expect(inputs.length).toBe(0);
  });

  it('contains zero <textarea> elements', () => {
    const { container } = render(<HomePage />);
    const textareas = container.querySelectorAll('textarea');
    expect(textareas.length).toBe(0);
  });

  it('contains visible actionable telephone links', () => {
    const { container } = render(<HomePage />);
    const phoneLinks = container.querySelectorAll('a[href^="tel:"]');
    expect(phoneLinks.length).toBeGreaterThan(0);
    expect(phoneLinks[0].getAttribute('href')).toBe('tel:+18436403036');
  });
});

