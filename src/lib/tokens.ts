/**
 * AIRO Pharmacy — Design Tokens Specification
 * Brand Architecture Version 2.0 (Official AIRO Red Identity)
 * Standards: WCAG 2.2 Level AA / Level AAA Conformance
 */

export const tokens = {
  brand: {
    name: 'AIRO Pharmacy',
    tagline: 'The Right Medication, for the Right Patient, at the Right Cost.',
    location: 'Charleston, South Carolina',
    phone: '(843) 640-3036',
    phoneHref: 'tel:+18436403036',
    email: 'airopharmacy@airopharma.com',
    logo: '/images/logo-airo-pharmacy.png',
    emblem: '/images/logo-emblem.png',
    address: {
      street: '1027 Physicians Dr, Suite 215',
      city: 'Charleston',
      state: 'SC',
      zip: '29414',
      country: 'USA',
      full: '1027 Physicians Dr, Suite 215, Charleston, SC 29414',
      mapsUrl:
        'https://maps.google.com/?q=1027+Physicians+Dr+Suite+215+Charleston+SC+29414',
    },
    hours: [
      { days: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
      { days: 'Saturday', hours: '9:00 AM – 3:00 PM' },
      { days: 'Sunday', hours: 'Closed' },
    ],
  },
  colors: {
    brand: {
      primary: '#D2202A', // Dominant AIRO Red (RGB: 210, 32, 42)
      dark: '#A61922',    // Deep Crimson for hover/active/AAA text
      deep: '#7D1219',
      light: '#FDF2F2',   // Warm soft red tint
      subtle: '#FEE2E2',  // Light red border/accent
    },
    text: {
      primary: '#111827',   // Deep slate charcoal for primary readable text (16:1 contrast)
      brand: '#D2202A',     // AIRO Red for headlines/highlights
      secondary: '#4B5563', // Neutral gray for body copy (7.5:1 contrast)
      muted: '#6B7280',     // Helper/subtext
      light: '#FFFFFF',     // White
      tertiary: '#FFFFFF',
    },
    surface: {
      base: '#FFFFFF',      // Clean clinical white
      strong: '#F9FAFB',    // Subtle neutral section background
      subtle: '#F3F4F6',    // Soft card/pill surface
      tint: '#FDF2F2',      // Warm brand red tint surface
      dark: '#111827',      // Deep slate for footer
      foothills: '#F8F6F2', // Foothills warm stone surface
    },
    border: {
      subtle: 'rgba(210, 32, 42, 0.12)',
      medium: '#E5E7EB',
      strong: '#D2202A',
    },
    status: {
      focus: '#D2202A',
      error: '#D2202A',
    },
  },
  typography: {
    fontFamily: {
      primary:
        'Seed Sans, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
    size: {
      xs: '10px',
      sm: '12px',
      md: '14px', // Base
      lg: '16px',
      xl: '18px',
      '2xl': '20px',
      '3xl': '32px',
      '4xl': '36px',
    },
    weight: {
      base: 350,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      base: '19.6px',
    },
  },
  spacing: {
    1: '4px',
    2: '5px',
    3: '6px',
    4: '7px',
    5: '8px',
    6: '10px',
    7: '10.5px',
    8: '12px',
    10: '10px',
    12: '12px',
    16: '16px',
    20: '20px',
    24: '24px',
    32: '32px',
    40: '40px',
    48: '48px',
    64: '64px',
    80: '80px',
  },
  radius: {
    xs: '8px',
    sm: '16px',
    md: '1000px', // Pill
  },
  motion: {
    duration: {
      instant: '200ms',
      fast: '250ms',
      normal: '600ms',
    },
  },
  /**
   * Foothills Professional Pharmacy Design System (foothillsDESIGN.md)
   * Harmonized with AIRO Brand Red (#D2202A)
   */
  foothills: {
    fontFamily: '"Urbanist", system-ui, sans-serif',
    typography: {
      xs: '14px',
      sm: '16px', // Foothills base
      md: '18px',
      lg: '20px',
      xl: '24px',
      '2xl': '32px',
      '3xl': '40px',
      '4xl': '48px',
    },
    colors: {
      surfaceStrong: '#F8F6F2', // Warm Stone / Oat Background
      surfaceCard: '#FFFFFF',   // Crisp White Card
      surfaceSubtle: '#F3EFEA', // Secondary Stone
      surfaceDark: '#222222',   // Deep Charcoal
      textPrimary: '#222222',   // Deep Charcoal (14.2:1 contrast)
      textSecondary: '#555555', // Neutral Dark Gray (5.8:1 contrast)
      textMuted: '#7C7C7C',     // Muted Helper Text
      textTertiary: '#FFFFFF',
      brandRed: '#D2202A',      // AIRO Primary Brand Red
      brandDark: '#A61922',
      brandLight: '#FDF2F2',
      border: '#EAE6DF',
    },
    spacing: {
      1: '4px',
      2: '5px',
      3: '8px',
      4: '9px',
      5: '10px',
      6: '11px',
      7: '12px',
      8: '14px',
    },
    radius: {
      xs: '8px',
      sm: '16px',
      md: '32px',
      lg: '9999px',
    },
    motion: {
      instant: '200ms',
    },
  },
} as const;

export type DesignTokens = typeof tokens;
