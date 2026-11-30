import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Card Component', () => {
  it('renders default variant correctly', () => {
    const { container } = render(<Card>Default Content</Card>);
    expect(screen.getByText('Default Content')).toBeDefined();
    expect((container.firstChild as HTMLElement).className).toContain('bg-white');
  });

  it('renders subtle variant correctly', () => {
    const { container } = render(<Card variant="subtle">Subtle Content</Card>);
    expect(screen.getByText('Subtle Content')).toBeDefined();
    expect((container.firstChild as HTMLElement).className).toContain('bg-seed-surface-strong');
  });

  it('renders bordered variant correctly', () => {
    const { container } = render(<Card variant="bordered">Bordered Content</Card>);
    expect(screen.getByText('Bordered Content')).toBeDefined();
    expect((container.firstChild as HTMLElement).className).toContain('bg-transparent');
  });
});

describe('Badge Component', () => {
  it('renders brand variant correctly', () => {
    const { container } = render(<Badge variant="brand">Brand Badge</Badge>);
    expect(screen.getByText('Brand Badge')).toBeDefined();
    expect((container.firstChild as HTMLElement).className).toContain('bg-seed-red');
  });

  it('renders cream variant as default', () => {
    const { container } = render(<Badge>Default Badge</Badge>);
    expect(screen.getByText('Default Badge')).toBeDefined();
    expect((container.firstChild as HTMLElement).className).toContain('bg-seed-red-light');
    expect((container.firstChild as HTMLElement).className).toContain('text-seed-red');
  });

  it('renders outline variant', () => {
    const { container } = render(<Badge variant="outline">Outline Badge</Badge>);
    expect(screen.getByText('Outline Badge')).toBeDefined();
    expect((container.firstChild as HTMLElement).className).toContain('bg-transparent');
  });
});

describe('Header Component', () => {
  it('renders brand wordmark and 3 primary core navigation links', () => {
    render(<Header />);
    expect(screen.getByLabelText('AIRO Pharmacy - Home')).toBeDefined();
    expect(screen.getByRole('link', { name: /how switching works/i })).toBeDefined();
    expect(screen.getByRole('link', { name: /services/i })).toBeDefined();
    expect(screen.getByRole('link', { name: /about us/i })).toBeDefined();
  });

  it('toggles mobile navigation drawer on button click', () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText(/open navigation menu/i);
    fireEvent.click(toggleButton);
    expect(screen.getByLabelText(/mobile navigation menu/i)).toBeDefined();
  });
});

describe('Footer Component', () => {
  it('renders emergency banner and HIPAA compliance reassurance', () => {
    render(<Footer />);
    expect(screen.getByText(/in a medical emergency, call/i)).toBeDefined();
    expect(screen.getByText(/zero phi collection:/i)).toBeDefined();
    expect(screen.getByRole('link', { name: /how it works/i })).toBeDefined();
    expect(screen.getByRole('link', { name: /about us & location/i })).toBeDefined();
    expect(screen.getByRole('link', { name: /hipaa notice of privacy practices/i })).toBeDefined();
    expect(screen.getByRole('link', { name: /website terms of use/i })).toBeDefined();
    expect(screen.getByRole('link', { name: /wcag 2.2 aa accessibility statement/i })).toBeDefined();
  });
});
