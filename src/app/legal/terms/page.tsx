import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `Terms of Use | ${tokens.brand.name}`,
  description:
    'Website Terms of Use governing access to the public informational website of AIRO Pharmacy in Charleston, SC.',
};

export default function TermsOfUsePage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-seed-red/10 bg-gradient-to-b from-seed-red-light/60 to-white px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="brand" className="mb-seed-16">
            Legal Terms
          </Badge>
          <h1 className="font-primary text-seed-3xl font-bold tracking-tight text-seed-text-primary sm:text-seed-4xl">
            Website Terms of Use
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-seed-sm text-seed-text-secondary sm:text-seed-md">
            Last Updated: November 18, 2026 • AIRO Pharmacy
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-3xl space-y-seed-32 text-seed-sm leading-relaxed text-seed-text-primary/85">
          {/* Emergency Warning */}
          <Card className="border-seed-border-subtle bg-seed-surface-strong p-seed-24">
            <div className="flex items-start gap-seed-12">
              <AlertTriangle className="h-6 w-6 shrink-0 text-amber-600 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-seed-md font-semibold text-seed-text-primary">
                  Medical Emergency Disclaimer
                </h2>
                <p className="mt-seed-4 text-seed-xs leading-relaxed text-seed-text-primary/80">
                  This website does not provide emergency medical services or clinical advice. If you think you may have a medical emergency, call your doctor or <strong>911</strong> immediately. Never disregard professional medical advice or delay seeking care because of content on this website.
                </p>
              </div>
            </div>
          </Card>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              1. Informational Purpose Only
            </h2>
            <p className="mt-seed-8">
              The contents of this website (such as text, graphics, phone numbers, and service descriptions) are for informational purposes only. The information is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions regarding a medical condition.
            </p>
          </div>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              2. No Online Prescription Dispensing
            </h2>
            <p className="mt-seed-8">
              This website does not sell, dispense, or ship prescription medications online. Any prescription dispensing, compounding, or consultation occurs exclusively through licensed pharmacists at our brick-and-mortar pharmacy location in Charleston, South Carolina, upon receipt of a valid prescription order from a licensed healthcare practitioner.
            </p>
          </div>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              3. Intellectual Property
            </h2>
            <p className="mt-seed-8">
              All materials, design tokens, text, logos, and graphics displayed on this website are the property of AIRO Pharmacy or its licensors and are protected by applicable trademark and copyright laws.
            </p>
          </div>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              4. Governing Law
            </h2>
            <p className="mt-seed-8">
              These Terms of Use are governed by and construed in accordance with the laws of the State of South Carolina, without giving effect to any principles of conflicts of law.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
