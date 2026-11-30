import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Foothills Professional Pharmacy Design System (foothillsDESIGN.md)
        foothills: {
          surface: '#F8F6F2',       // Warm Stone / Oat Background
          card: '#FFFFFF',          // Clean White Elevated Card
          dark: '#222222',          // Deep Charcoal Text (High Contrast 14.2:1)
          muted: '#7C7C7C',         // Muted Label Gray
          subtle: '#F3EFEA',        // Secondary Stone Tint
          border: '#EAE6DF',        // Clean Natural Border
        },
        seed: {
          // Official AIRO Red Brand Palette
          'red': '#D2202A',            // Primary AIRO Brand Red (RGB: 210, 32, 42)
          'red-dark': '#A61922',       // Dark crimson for hover / active (AAA)
          'red-deep': '#7D1219',
          'red-light': '#FDF2F2',      // Warm soft red tint
          'red-subtle': '#FEE2E2',     // Light red accent/border
          
          // Typography Colors (Foothills Hierarchy)
          'text-primary': '#222222',   // Deep Charcoal (Foothills standard)
          'text-brand': '#D2202A',     // AIRO Red for headlines/highlights
          'text-secondary': '#555555', // Neutral dark gray for body copy (7:1 contrast)
          'text-muted': '#7C7C7C',     // Foothills muted helper text
          'text-light': '#FFFFFF',     // Pure white
          'text-tertiary': '#FFFFFF',
          
          // Surface Colors (Foothills Hierarchy)
          'surface-base': '#FFFFFF',   // Crisp clinical white
          'surface-strong': '#F8F6F2', // Foothills Signature Warm Stone Surface
          'surface-subtle': '#F3EFEA', // Secondary subtle stone surface
          'surface-tint': '#FDF2F2',   // Warm red-tinted card surface
          'surface-dark': '#222222',   // Deep Charcoal for footer/contrast
          
          // Border Colors
          'border-subtle': 'rgba(210, 32, 42, 0.12)',
          'border-medium': '#EAE6DF',
          'border-strong': '#D2202A',
          
          // Status Colors
          'status-focus': '#D2202A',
          'status-error': '#D2202A',
        },
      },
      fontFamily: {
        primary: [
          '"Plus Jakarta Sans"',
          '"Urbanist"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        serif: [
          '"Playfair Display"',
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'Times',
          'serif',
        ],
        display: [
          '"Playfair Display"',
          'Georgia',
          'serif',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          '"Urbanist"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      fontSize: {
        // Foothills Typography Scale (foothillsDESIGN.md)
        'foothills-xs': ['14px', { lineHeight: '20px' }],
        'foothills-sm': ['16px', { lineHeight: '24px' }],
        'foothills-md': ['18px', { lineHeight: '26px' }],
        'foothills-lg': ['20px', { lineHeight: '28px' }],
        'foothills-xl': ['24px', { lineHeight: '32px' }],
        'foothills-2xl': ['32px', { lineHeight: '40px' }],
        'foothills-3xl': ['40px', { lineHeight: '48px' }],
        'foothills-4xl': ['48px', { lineHeight: '56px' }],

        // Seed System Compatibility
        'seed-xs': ['10px', { lineHeight: '14px' }],
        'seed-sm': ['12px', { lineHeight: '16.8px' }],
        'seed-md': ['14px', { lineHeight: '19.6px' }],
        'seed-lg': ['16px', { lineHeight: '24px' }],
        'seed-xl': ['18px', { lineHeight: '26px' }],
        'seed-2xl': ['20px', { lineHeight: '28px' }],
        'seed-3xl': ['32px', { lineHeight: '40px' }],
        'seed-4xl': ['40px', { lineHeight: '48px' }],
      },
      fontWeight: {
        'seed-base': '400',
      },
      spacing: {
        'seed-1': '4px',
        'seed-2': '5px',
        'seed-3': '8px',
        'seed-4': '9px',
        'seed-5': '10px',
        'seed-6': '11px',
        'seed-7': '12px',
        'seed-8': '14px',
        'seed-10': '10px',
        'seed-12': '12px',
        'seed-16': '16px',
        'seed-20': '20px',
        'seed-24': '24px',
        'seed-32': '32px',
        'seed-40': '40px',
        'seed-48': '48px',
        'seed-64': '64px',
        'seed-80': '80px',
      },
      borderRadius: {
        // Foothills Radius Scale (foothillsDESIGN.md)
        'foothills-xs': '8px',
        'foothills-sm': '16px',
        'foothills-md': '32px',
        'foothills-pill': '9999px',
        'seed-xs': '8px',
        'seed-sm': '16px',
        'seed-md': '9999px',
      },
      boxShadow: {
        '2xs': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'xs': '0 1px 3px 0 rgba(0, 0, 0, 0.06)',
        'foothills-card': '0 2px 12px rgba(0, 0, 0, 0.04)',
        'foothills-card-hover': '0 8px 24px rgba(0, 0, 0, 0.08)',
        'foothills-float': '0 4px 16px rgba(0, 0, 0, 0.06)',
        'foothills-button': '0 2px 6px rgba(210, 32, 42, 0.2)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      transitionDuration: {
        'seed-instant': '200ms',
        'seed-fast': '250ms',
        'seed-normal': '350ms',
      },
    },
  },
  plugins: [],
};

export default config;
