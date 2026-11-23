import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `HIPAA Notice of Privacy Practices | ${tokens.brand.name}`,
  description:
    'Federal HIPAA Notice of Privacy Practices describing how medical information about you may be used and disclosed by AIRO Pharmacy.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-seed-red/10 bg-gradient-to-b from-seed-red-light/60 to-white px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="brand" className="mb-seed-16">
            Federal HIPAA Compliance
          </Badge>
          <h1 className="font-primary text-seed-3xl font-bold tracking-tight text-seed-text-primary sm:text-seed-4xl">
            Notice of Privacy Practices
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-seed-sm text-seed-text-secondary sm:text-seed-md">
            Effective Date: November 18, 2026 • AIRO Pharmacy, Charleston, South Carolina
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-3xl space-y-seed-32 text-seed-sm leading-relaxed text-seed-text-secondary">
          <Card className="border-seed-red/20 bg-seed-red-light/40 p-seed-24">
            <div className="flex items-start gap-seed-12">
              <ShieldCheck className="h-6 w-6 shrink-0 text-seed-red mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-seed-md font-bold text-seed-red">
                  Website Zero-PHI Architecture Notice
                </h2>
                <p className="mt-seed-4 text-seed-xs text-seed-text-secondary">
                  This public website does not collect, process, or store Protected Health Information (PHI). We do not provide public text input forms or tracking pixels. All prescription dispensing and medical consultations occur under strict HIPAA safeguards over direct telephone lines or in person at our licensed Charleston facility.
                </p>
              </div>
            </div>
          </Card>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              1. Our Pledge Regarding Health Information
            </h2>
            <p className="mt-seed-8">
              We understand that information about you and your health is personal. We are committed to protecting medical information about you. We create a record of the care and services you receive at AIRO Pharmacy. We need this record to provide you with quality medication services and to comply with legal requirements.
            </p>
          </div>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              2. How We May Use and Disclose Health Information About You
            </h2>
            <ul className="mt-seed-8 list-disc space-y-seed-8 pl-seed-24">
              <li>
                <strong>For Treatment:</strong> We use your health information to dispense prescription medications, verify dosages, screen for adverse drug interactions, and coordinate with your prescribers.
              </li>
              <li>
                <strong>For Payment:</strong> We submit claims to your health insurance plan, Medicare Part D, or pharmacy benefit manager (PBM) to receive payment for prescriptions dispensed.
              </li>
              <li>
                <strong>For Healthcare Operations:</strong> We use records to review clinical dispensing quality, conduct compliance audits, and evaluate staff performance.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              3. Uses and Disclosures That Require Your Written Authorization
            </h2>
            <p className="mt-seed-8">
              We will never sell your protected health information or use your records for third-party marketing purposes without your explicit written authorization. You may revoke any authorization in writing at any time.
            </p>
          </div>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              4. Your Rights Regarding Your Health Information
            </h2>
            <ul className="mt-seed-8 list-disc space-y-seed-8 pl-seed-24">
              <li><strong>Right to Inspect and Copy:</strong> You have the right to inspect and receive a copy of your medication records.</li>
              <li><strong>Right to Amend:</strong> If you feel medication records are incorrect, you may request an amendment in writing.</li>
              <li><strong>Right to an Accounting of Disclosures:</strong> You have the right to request a list of certain disclosures we have made of your health records.</li>
              <li><strong>Right to Request Confidential Communications:</strong> You may request that we communicate with you via specific phone numbers or addresses.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-primary text-seed-xl font-semibold text-seed-text-primary">
              5. Contacting the Privacy Officer
            </h2>
            <p className="mt-seed-8">
              If you have questions about this notice or wish to exercise any of your privacy rights, please contact our designated Privacy Officer:
            </p>
            <div className="mt-seed-16 space-y-seed-4 text-seed-sm text-seed-text-primary">
              <p><strong>Privacy Officer, AIRO Pharmacy</strong></p>
              <p>{tokens.brand.address.full}</p>
              <p>Telephone: <a href={tokens.brand.phoneHref} className="underline">{tokens.brand.phone}</a></p>
              <p>Email: <a href={`mailto:${tokens.brand.email}`} className="underline">{tokens.brand.email}</a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
