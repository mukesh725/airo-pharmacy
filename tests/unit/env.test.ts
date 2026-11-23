import { describe, it, expect } from 'vitest';
import { env } from '@/lib/env';

describe('Environment Variables Validation', () => {
  it('loads valid default environment values', () => {
    expect(env.NEXT_PUBLIC_PHARMACY_NAME).toBe('AIRO Pharmacy');
    expect(env.NEXT_PUBLIC_PHARMACY_PHONE).toBe('(843) 640-3036');
    expect(env.NEXT_PUBLIC_PHARMACY_EMAIL).toBe('airopharmacy@airopharma.com');
  });

  it('validates email format strictly', () => {
    expect(env.NEXT_PUBLIC_PHARMACY_EMAIL).toContain('@');
    expect(env.NEXT_PUBLIC_PHARMACY_EMAIL).toContain('.');
  });
});

