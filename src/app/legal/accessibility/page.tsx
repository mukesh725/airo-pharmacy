import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Eye, CheckCircle2, Phone, Mail } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `Accessibility Statement (WCAG 2.2 AA) | ${tokens.brand.name}`,
  description:
    'AIRO Pharmacy commitment to web accessibility under Web Content Accessibility Guidelines (WCAG) 2.2 Level AA.',
};

export default function AccessibilityStatementPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-seed-red/10 bg-gradient-to-b from-seed-red-light/60 to-white px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="brand" className="mb-seed-16">
            Digital Accessibility
          </Badge>
          <h1 className="font-primary text-seed-3xl font-bold tracking-tight text-seed-text-primary sm:text-seed-4xl">
            Accessibility Statement
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-seed-sm text-seed-text-secondary sm:text-seed-md">
            Conforming to Web Content Accessibility Guidelines (WCAG) 2.2 Level AA
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-3xl space-y-seed-32 text-seed-sm leading-relaxed text-seed-text-primary/85">
          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              Our Commitment to Accessible Healthcare Information
            </h2>
            <p className="mt-seed-8">
              AIRO Pharmacy is committed to ensuring digital accessibility for all patients, caregivers, and community members, including individuals with disabilities. We continuously optimize the user experience for everyone and apply the relevant accessibility standards under <strong>WCAG 2.2 Level AA</strong>.
            </p>
          </div>

          <Card className="border-seed-border-subtle bg-seed-surface-strong p-seed-24">
            <h3 className="text-seed-md font-semibold text-seed-text-primary">
              Accessibility Measures Implemented
            </h3>
            <div className="mt-seed-16 space-y-seed-8 text-seed-xs text-seed-text-primary/85">
              <div className="flex items-start gap-seed-8">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-seed-text-primary mt-0.5" aria-hidden="true" />
                <span>
                  <strong>High Contrast Typography:</strong> Text color `#1c3a13` on background `#f6f7ef` exceeds 9.8:1 contrast ratio (surpassing the 4.5:1 AA requirement).
                </span>
              </div>
              <div className="flex items-start gap-seed-8">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-seed-text-primary mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Keyboard-First Navigation:</strong> Full site functionality accessible via standard keyboard navigation with visible 3px focus rings.
                </span>
              </div>
              <div className="flex items-start gap-seed-8">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-seed-text-primary mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Screen Reader Optimization:</strong> Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`), explicit `aria-label` tags, and skip-to-content links.
                </span>
              </div>
              <div className="flex items-start gap-seed-8">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-seed-text-primary mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Touch Target Sizing:</strong> All mobile interactive elements provide at least 44px by 44px clickable areas to accommodate motor accessibility.
                </span>
              </div>
            </div>
          </Card>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              Feedback & Assistance
            </h2>
            <p className="mt-seed-8">
              If you experience any difficulty accessing any content on this website or require assistance with any service, please contact us. We are pleased to assist you directly over the phone or in person:
            </p>
            <div className="mt-seed-16 space-y-seed-4 text-seed-sm text-seed-text-primary">
              <p><strong>AIRO Pharmacy Accessibility Coordinator</strong></p>
              <p>Telephone: <a href={tokens.brand.phoneHref} className="underline">{tokens.brand.phone}</a></p>
              <p>Email: <a href={`mailto:${tokens.brand.email}`} className="underline">{tokens.brand.email}</a></p>
              <p>Physical Location: {tokens.brand.address.full}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
