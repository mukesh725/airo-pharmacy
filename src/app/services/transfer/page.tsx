import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, CheckCircle2, ShieldCheck, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `How to Transfer Prescriptions | ${tokens.brand.name}`,
  description:
    'Transfer your prescriptions to AIRO Pharmacy in Charleston, SC easily over the phone. No online paperwork or complex forms required.',
};

export default function TransferPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-seed-16">
            Effortless Transition
          </div>
          <h1 className="font-sans text-[36px] sm:text-[48px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Transferring to AIRO Pharmacy is <span className="text-seed-red">Fast & Easy.</span>
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed">
            No complicated online accounts, login portals, or tedious forms. Just a quick two-minute phone call with our Charleston pharmacy team.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-4xl space-y-seed-48">
          {/* 3 Step Transfer Flow */}
          <div className="space-y-seed-24">
            <h2 className="text-center font-primary text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#222222]">
              How the Transfer Process Works
            </h2>

            <div className="grid grid-cols-1 gap-seed-20 md:grid-cols-3">
              <Card className="flex flex-col items-start">
                <span className="font-primary text-[28px] font-bold text-seed-red">
                  Step 1
                </span>
                <h3 className="mt-seed-8 text-[18px] font-semibold text-[#222222]">
                  Call Our Team
                </h3>
                <p className="mt-seed-4 text-[14px] text-[#555555] leading-relaxed">
                  Dial <strong>(843) 640-3036</strong> during business hours to speak directly with an AIRO staff member.
                </p>
              </Card>

              <Card className="flex flex-col items-start">
                <span className="font-primary text-[28px] font-bold text-seed-red">
                  Step 2
                </span>
                <h3 className="mt-seed-8 text-[18px] font-semibold text-[#222222]">
                  Share Your Details
                </h3>
                <p className="mt-seed-4 text-[14px] text-[#555555] leading-relaxed">
                  Provide your name and the name/phone of the pharmacy where your prescriptions are currently held.
                </p>
              </Card>

              <Card className="flex flex-col items-start">
                <span className="font-primary text-[28px] font-bold text-seed-red">
                  Step 3
                </span>
                <h3 className="mt-seed-8 text-[18px] font-semibold text-[#222222]">
                  We Handle the Rest
                </h3>
                <p className="mt-seed-4 text-[14px] text-[#555555] leading-relaxed">
                  Our licensed pharmacists coordinate directly with your former pharmacy to transfer your medication records.
                </p>
              </Card>
            </div>
          </div>

          {/* Privacy Notice Box */}
          <div className="rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] p-seed-28 sm:p-seed-32 shadow-sm">
            <div className="flex items-start gap-seed-12">
              <ShieldCheck className="h-6 w-6 shrink-0 text-seed-red mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-[17px] font-semibold text-[#222222]">
                  Why We Don’t Use Web Intake Forms for Transfers
                </h3>
                <p className="mt-seed-4 text-[14px] text-[#555555] leading-relaxed">
                  Under federal HIPAA privacy standards, patient medication names, insurance numbers, and health histories require strict safeguards. We intentionally avoid web forms to prevent accidental public disclosure of your medical data. A direct phone call with our licensed staff ensures maximum privacy and immediate verification.
                </p>
              </div>
            </div>
          </div>

          {/* Action Call Banner */}
          <div className="rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] p-seed-32 sm:p-seed-40 text-center shadow-sm">
            <h2 className="font-primary text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#222222]">
              Ready to Switch to Personalized Pharmacy Care?
            </h2>
            <p className="mx-auto mt-seed-8 max-w-xl text-[15px] text-[#555555]">
              Our team is ready to assist you Monday through Friday from 9am to 6pm, and Saturday from 9am to 3pm.
            </p>
            <div className="mt-seed-24">
              <a href={tokens.brand.phoneHref}>
                <Button variant="primary" size="lg" className="gap-seed-8 rounded-full shadow-sm">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call to Transfer: {tokens.brand.phone}</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
