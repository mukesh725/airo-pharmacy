import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, CheckCircle2, Sparkles, ShieldCheck, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `Custom Compounding Pharmacy | ${tokens.brand.name}`,
  description:
    'Customized prescription formulations, dye-free capsules, flavored pediatric liquids, and veterinary compounding at AIRO Pharmacy in Charleston, SC.',
};

export default function CompoundingPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-seed-16">
            Specialized Formulations
          </div>
          <h1 className="font-sans text-[36px] sm:text-[48px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Custom Compounding for <span className="text-seed-red">Unique Patient Needs.</span>
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed">
            When standard commercially manufactured drugs fall short, our licensed pharmacists create tailored medication formulations in partnership with your healthcare provider.
          </p>

          {/* Compounding Lab Showcase Photo */}
          <div className="relative mx-auto mt-seed-32 max-w-4xl overflow-hidden rounded-[24px] sm:rounded-[32px] border border-[#EAE6DF] bg-[#F8F6F2] shadow-sm">
            <Image
              src="/images/compounding-lab.jpg"
              alt="AIRO Pharmacy compounding laboratory workbench with analytical balance and precision glassware"
              width={1200}
              height={550}
              priority
              className="w-full object-cover aspect-[21/9]"
            />
            <div className="absolute bottom-seed-12 left-seed-12 rounded-[14px] bg-white px-seed-16 py-seed-8 text-[12px] font-semibold text-seed-red border border-[#EAE6DF] shadow-xs">
              USP-Compliant Compounding Facility • Charleston, SC
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-5xl space-y-seed-48">
          {/* What is compounding */}
          <div className="grid grid-cols-1 gap-seed-32 md:grid-cols-2 items-center">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-widest text-seed-red">
                Precision Formulation
              </span>
              <h2 className="mt-2 font-primary text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#222222] leading-snug">
                What is Pharmacy Compounding?
              </h2>
              <p className="mt-seed-12 text-[15px] leading-relaxed text-[#555555]">
                Compounding is the art and science of preparing customized medications. We work directly with prescribers to adjust active ingredient strengths, alter dosage forms, or eliminate unwanted binders, dyes, and preservatives.
              </p>
              <div className="mt-seed-20 space-y-seed-8 text-[14px] text-[#222222]">
                <div className="flex items-center gap-seed-8">
                  <CheckCircle2 className="h-4 w-4 text-seed-red shrink-0" aria-hidden="true" />
                  <span>Dye-free, gluten-free, sugar-free, or lactose-free formulations</span>
                </div>
                <div className="flex items-center gap-seed-8">
                  <CheckCircle2 className="h-4 w-4 text-seed-red shrink-0" aria-hidden="true" />
                  <span>Liquid suspensions for patients unable to swallow capsules</span>
                </div>
                <div className="flex items-center gap-seed-8">
                  <CheckCircle2 className="h-4 w-4 text-seed-red shrink-0" aria-hidden="true" />
                  <span>Custom veterinary dosage forms and palatable flavorings</span>
                </div>
                <div className="flex items-center gap-seed-8">
                  <CheckCircle2 className="h-4 w-4 text-seed-red shrink-0" aria-hidden="true" />
                  <span>Solutions for commercially discontinued medications</span>
                </div>
              </div>
            </div>

            <Card className="flex flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-seed-16 text-[20px] font-semibold text-[#222222] tracking-tight">
                  Quality & Safety Standards
                </h3>
                <p className="mt-seed-8 text-[14px] leading-relaxed text-[#555555]">
                  All custom preparations are compounded under rigorous state regulations and United States Pharmacopeia (USP) guidelines. We use pure pharmaceutical-grade active ingredients sourced exclusively from FDA-registered facilities.
                </p>
              </div>
              <p className="mt-seed-16 text-[12px] text-[#7C7C7C]">
                Non-sterile compounding adhering to USP 795 standards.
              </p>
            </Card>
          </div>

          {/* How to Order Compounding */}
          <div className="rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] p-seed-32 sm:p-seed-40 shadow-sm">
            <h2 className="font-primary text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#222222]">
              How to Get a Compounded Prescription
            </h2>
            <div className="mt-seed-24 grid grid-cols-1 gap-seed-24 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-seed-24 border border-[#EAE6DF] shadow-xs">
                <span className="font-primary text-[28px] font-bold text-seed-red">
                  01
                </span>
                <h3 className="mt-seed-4 text-[17px] font-semibold text-[#222222]">
                  Talk to Your Doctor
                </h3>
                <p className="mt-seed-4 text-[13px] text-[#555555] leading-relaxed">
                  Discuss whether a customized dose, liquid formulation, or allergen-free compound is right for you.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-seed-24 border border-[#EAE6DF] shadow-xs">
                <span className="font-primary text-[28px] font-bold text-seed-red">
                  02
                </span>
                <h3 className="mt-seed-4 text-[17px] font-semibold text-[#222222]">
                  Prescriber Sends Rx
                </h3>
                <p className="mt-seed-4 text-[13px] text-[#555555] leading-relaxed">
                  Your physician sends the compounding formula directly to AIRO Pharmacy in Charleston.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-seed-24 border border-[#EAE6DF] shadow-xs">
                <span className="font-primary text-[28px] font-bold text-seed-red">
                  03
                </span>
                <h3 className="mt-seed-4 text-[17px] font-semibold text-[#222222]">
                  We Compound & Fill
                </h3>
                <p className="mt-seed-4 text-[13px] text-[#555555] leading-relaxed">
                  Our pharmacists prepare your medication with precision, ready for convenient pickup or delivery.
                </p>
              </div>
            </div>

            <div className="mt-seed-32 flex flex-wrap items-center justify-between gap-seed-16 pt-seed-24 border-t border-[#EAE6DF]">
              <p className="text-[15px] font-medium text-[#222222]">
                Have questions about our compounding capabilities?
              </p>
              <a href={tokens.brand.phoneHref}>
                <Button variant="primary" size="lg" className="gap-seed-8 rounded-full shadow-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {tokens.brand.phone}</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
