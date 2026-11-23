import { describe, it, expect } from 'vitest';
import { tokens } from '@/lib/tokens';

// Relative luminance formula per WCAG 2.2
function getLuminance(hex: string): number {
  const rgb = hex
    .replace('#', '')
    .match(/.{2}/g)!
    .map((x) => parseInt(x, 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getLuminance(hex1);
  const lum2 = getLuminance(hex2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

describe('Design Tokens & Foundations (docs/design.md)', () => {
  it('defines the correct brand identity', () => {
    expect(tokens.brand.name).toBe('AIRO Pharmacy');
    expect(tokens.brand.phone).toBe('(843) 640-3036');
    expect(tokens.brand.address.city).toBe('Charleston');
    expect(tokens.brand.address.state).toBe('SC');
  });

  it('contains the specified color palette', () => {
    expect(tokens.colors.brand.primary).toBe('#D2202A'); // AIRO Red
    expect(tokens.colors.text.primary).toBe('#111827'); // Charcoal
    expect(tokens.colors.surface.strong).toBe('#F9FAFB');
    expect(tokens.colors.surface.base).toBe('#FFFFFF');
  });

  it('satisfies WCAG 2.2 AA contrast requirements (>= 4.5:1 for normal text)', () => {
    // Contrast of Brand Red (#D2202A) on White surface (#FFFFFF) is 5.41:1
    const brandOnWhite = getContrastRatio(
      tokens.colors.brand.primary,
      tokens.colors.surface.base
    );
    expect(brandOnWhite).toBeGreaterThanOrEqual(4.5);

    // Contrast of Charcoal text (#111827) on White (#FFFFFF) is 16.1:1
    const textOnWhite = getContrastRatio(
      tokens.colors.text.primary,
      tokens.colors.surface.base
    );
    expect(textOnWhite).toBeGreaterThanOrEqual(7.0); // Passes AAA
  });

  it('satisfies high contrast for secondary text on dark surface', () => {
    const contrast = getContrastRatio(
      tokens.colors.surface.base,
      tokens.colors.surface.dark
    );
    expect(contrast).toBeGreaterThanOrEqual(4.5);
  });

  it('defines the 8-level typography scale matching seedDESIGN.md', () => {
    expect(tokens.typography.size.xs).toBe('10px');
    expect(tokens.typography.size.sm).toBe('12px');
    expect(tokens.typography.size.md).toBe('14px'); // Base
    expect(tokens.typography.size.lg).toBe('16px');
    expect(tokens.typography.size.xl).toBe('18px');
    expect(tokens.typography.size['2xl']).toBe('20px');
    expect(tokens.typography.size['3xl']).toBe('32px');
    expect(tokens.typography.size['4xl']).toBe('36px');
  });

  it('enforces seed radius tokens', () => {
    expect(tokens.radius.xs).toBe('8px');
    expect(tokens.radius.sm).toBe('16px');
    expect(tokens.radius.md).toBe('1000px'); // Pill
  });
});

