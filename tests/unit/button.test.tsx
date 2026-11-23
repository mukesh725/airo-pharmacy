import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/Button';

describe('Button Component (WCAG 2.2 AA and Seed Tokens)', () => {
  it('renders default primary button with correct styling', () => {
    render(<Button>Call Pharmacy</Button>);
    const button = screen.getByRole('button', { name: /call pharmacy/i });
    expect(button).toBeDefined();
    expect(button.className).toContain('rounded-seed-md');
    expect(button.className).toContain('bg-seed-red');
    expect(button.className).toContain('text-white');
  });

  it('enforces minimum touch target of 44px on md size', () => {
    render(<Button size="md">Touch Target</Button>);
    const button = screen.getByRole('button', { name: /touch target/i });
    expect(button.className).toContain('min-h-[44px]');
    expect(button.className).toContain('min-w-[44px]');
  });

  it('handles loading state with spinner and disabled behavior', () => {
    render(<Button isLoading>Submit</Button>);
    const button = screen.getByRole('button');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(screen.getByText('Loading...')).toBeDefined();
  });

  it('supports outline variant with high-contrast border', () => {
    render(<Button variant="outline">Directions</Button>);
    const button = screen.getByRole('button', { name: /directions/i });
    expect(button.className).toContain('border-seed-red');
    expect(button.className).toContain('text-seed-red');
  });
});

