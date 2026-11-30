import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Truck,
  CalendarSync,
  FlaskConical,
  Sparkles,
  HeartPulse,
  Activity,
  PawPrint,
  CreditCard,
  Building2,
  ChevronDown,
  Clock,
  MapPin,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `How Switching Works | ${tokens.brand.name}`,
  description:
    'Discover how Airo Pharmacy simplifies healthcare: prescription transfers in one phone call, refill synchronization, custom-made medicines, and free local delivery in Charleston.',
};

const FAQS = [
  {
    question: 'How do I transfer my prescriptions to AIRO Pharmacy?',
    answer:
      'Transferring is completely effortless and takes under two minutes over the telephone. Simply call our Charleston pharmacy team at (843) 640-3036 with your name, date of birth, and the name of your current pharmacy. Our licensed pharmacists contact your previous pharmacy directly to transfer your prescription files without any online paperwork or account hassle required from you.',
  },
  {
    question: 'What types of custom compounding do you provide?',
    answer:
      'We prepare customized, non-sterile formulations in accordance with USP <795> guidelines. This includes dye-free and allergen-free capsules, flavored liquid suspensions for pediatric patients, bioidentical hormone replacement therapies (BHRT), specialized topical dermatological preparations, and custom veterinary medications for household pets.',
  },
  {
    question: 'Does AIRO Pharmacy accept my insurance plan?',
    answer:
      'Yes. AIRO Pharmacy contracts with most major commercial insurance carriers, pharmacy benefit managers (PBMs), Medicare Part D prescription drug plans, and South Carolina Healthy Connections (Medicaid). We also accept HSA and FSA debit cards. Our clinical team verifies your insurance benefits upfront so you know your exact copay before any prescription is filled.',
  },
  {
    question: 'Can my doctor or provider send prescriptions electronically?',
    answer:
      'Yes. Prescribers can transmit electronic prescriptions directly to AIRO Pharmacy through certified EHR e-prescribing networks including Surescripts. Providers simply search for "AIRO Pharmacy" in Charleston, SC 29414 or enter our physical location at 1027 Physicians Dr, Suite 215.',
  },
  {
    question: 'How does local Charleston prescription courier delivery work?',
    answer:
      'We provide dedicated courier delivery throughout Charleston, West Ashley, Mount Pleasant, James Island, and surrounding Lowcountry areas for your maintenance and compounded medications. Call our team at (843) 640-3036 to confirm your delivery address and coordinate a delivery time that fits your schedule.',
  },
  {
    question: 'Why does your website not have an online prescription upload or refill form?',
    answer:
      'Under federal HIPAA privacy standards and our strict clinical safety protocols, your prescription history and medical details require the highest level of confidentiality. We intentionally do not use unauthenticated public web forms to prevent accidental data interception. Speaking directly with our licensed pharmacists over the phone ensures verified identity, accurate clinical reviews, and complete privacy protection.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col bg-white">
      {/* 1. Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-6">
            {"// THE AIRO CARE EXPERIENCE"}
          </div>
          <h1 className="font-sans text-[36px] sm:text-[52px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Simple, Personal & Transparent. <br className="hidden sm:inline" />
            <span className="text-seed-red">How Care Works Here.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed font-sans">
            Experience pharmacy the way it was meant to be. From 2-minute phone transfers to precision compounding and same-day Charleston delivery, here is how we partner with you and your healthcare provider.
          </p>

          {/* Quick Jump Anchor Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-[13px] font-semibold">
            <a
              href="#transfer"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              1. Transfer & e-Rx
            </a>
            <a
              href="#compounding"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              2. Custom Compounding
            </a>
            <a
              href="#sync"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              3. Refill Sync
            </a>
            <a
              href="#delivery"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              4. Local Delivery
            </a>
            <a
              href="#insurance"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              Insurance & Pricing
            </a>
            <a
              href="#faqs"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              FAQs
            </a>
          </div>
        </div>
      </section>

      {/* 2. Step 1: Transfer & e-Prescribing */}
      <section id="transfer" className="scroll-mt-24 border-b border-[#EAE6DF] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
                Step 01 • Seamless Onboarding
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#222222] leading-tight">
                Transfer Your Prescriptions in <span className="text-seed-red">Under 2 Minutes.</span>
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#555555] leading-relaxed font-sans">
                No endless online accounts, passwords, or tedious web forms. Switching to AIRO Pharmacy happens over one short phone call with our licensed Charleston pharmacy staff.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Zero Web Forms:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">Call us at (843) 640-3036. We handle 100% of the coordination directly with your previous pharmacy.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Physician Surescripts e-Rx:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">Your healthcare provider can send new electronic prescriptions directly to &ldquo;AIRO Pharmacy&rdquo; in Charleston, SC.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Private and secure:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">No sensitive medical or insurance data is ever transmitted over public website forms.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <a href={tokens.brand.phoneHref}>
                  <Button variant="primary" size="lg" className="rounded-full gap-2 shadow-sm font-semibold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call (843) 640-3036 to Transfer</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </a>
                <span className="text-[13px] text-[#7C7C7C] font-medium">
                  Direct telephone onboarding • Mon–Fri 9am–6pm
                </span>
              </div>
            </div>

            {/* Visual Card Column */}
            <div className="lg:col-span-5">
              <div className="rounded-[32px] bg-[#222222] p-8 sm:p-10 text-white shadow-xl border border-black/10">
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-seed-red" aria-hidden="true" />
                    <span className="text-[13px] font-bold uppercase tracking-wider text-white">EHR Prescriber Credentials</span>
                  </div>
                  <span className="text-[11px] font-bold text-seed-red bg-white/10 px-2.5 py-1 rounded-full">Active</span>
                </div>

                <div className="mt-6 space-y-4 text-[14px]">
                  <div>
                    <p className="text-[12px] uppercase tracking-wider text-[#A3A3A3] font-semibold">EHR Pharmacy Name</p>
                    <p className="font-bold text-white text-[16px] mt-0.5">AIRO PHARMACY</p>
                  </div>
                  <div>
                    <p className="text-[12px] uppercase tracking-wider text-[#A3A3A3] font-semibold">Surescripts Routing</p>
                    <p className="font-semibold text-white mt-0.5">Charleston, SC 29414</p>
                  </div>
                  <div>
                    <p className="text-[12px] uppercase tracking-wider text-[#A3A3A3] font-semibold">Physical Facility Address</p>
                    <p className="font-semibold text-white mt-0.5">1027 Physicians Dr, Suite 215</p>
                  </div>
                  <div>
                    <p className="text-[12px] uppercase tracking-wider text-[#A3A3A3] font-semibold">Direct Provider Telephone</p>
                    <p className="font-semibold text-seed-red mt-0.5">(843) 640-3036</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 text-[12px] text-[#A3A3A3] leading-relaxed">
                  Physicians and clinical practices can transmit e-prescriptions 24/7. Turnaround for custom formulations is typically 24–48 hours.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Step 2: Custom Compounding */}
      <section id="compounding" className="scroll-mt-24 border-b border-[#EAE6DF] bg-[#F8F6F2] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-xs">
              Step 02 • Tailored Formulations
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#222222] leading-tight">
              Precision USP &lt;795&gt; <span className="text-seed-red">Custom Compounding.</span>
            </h2>
            <p className="mt-4 text-[16px] sm:text-[18px] text-[#555555] leading-relaxed font-sans">
              When commercially manufactured medications are discontinued, contain adverse allergens, or lack patient-appropriate dosing, our West Ashley lab formulates individual solutions.
            </p>
          </div>

          {/* Laboratory Showcase Banner */}
          <div className="relative overflow-hidden rounded-[32px] border border-[#EAE6DF] bg-white shadow-sm mb-12">
            <Image
              src="/images/compounding-lab.jpg"
              alt="AIRO Pharmacy compounding laboratory in Charleston SC with analytical balance and calibrated glassware"
              width={1240}
              height={520}
              className="w-full object-cover aspect-[21/9]"
            />
            <div className="p-6 sm:p-8 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#EAE6DF]">
              <div>
                <p className="text-[16px] font-bold text-[#222222]">
                  USP &lt;795&gt; Non-Sterile Compounding Facility
                </p>
                <p className="text-[13px] text-[#7C7C7C] mt-0.5">
                  Analytical precision balances, micro-blending equipment, and batch potency documentation in West Ashley.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-4 py-1.5 text-[12px] font-semibold text-seed-red border border-[#EAE6DF]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>100% Licensed SC Pharmacists</span>
              </div>
            </div>
          </div>

          {/* 4 Formulation Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-[24px] p-6 border border-[#EAE6DF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-[#F8F6F2] flex items-center justify-center text-seed-red mb-4">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  Dermatology & Topicals
                </h3>
                <p className="text-[13px] text-[#666666] leading-relaxed font-sans">
                  Targeted topical ointments, non-comedogenic creams, acne regimens, and scar gels formulated for sensitive skin.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-semibold text-seed-red">
                Dye-Free • Fragrance-Free
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 border border-[#EAE6DF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-[#F8F6F2] flex items-center justify-center text-seed-red mb-4">
                  <HeartPulse className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  Bioidentical Hormones (BHRT)
                </h3>
                <p className="text-[13px] text-[#666666] leading-relaxed font-sans">
                  Physician-customized hormone therapy including progesterone, estradiol, and thyroid support formulated per lab testing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-semibold text-seed-red">
                Exact Physiological Dosing
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 border border-[#EAE6DF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-[#F8F6F2] flex items-center justify-center text-seed-red mb-4">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  Pediatric Suspensions
                </h3>
                <p className="text-[13px] text-[#666666] leading-relaxed font-sans">
                  Kid-friendly natural flavoring (tutti-frutti, bubblegum, grape) and allergen-free liquid suspensions for easy swallowing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-semibold text-seed-red">
                Sugar-Free Options Available
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 border border-[#EAE6DF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-[#F8F6F2] flex items-center justify-center text-seed-red mb-4">
                  <PawPrint className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  Veterinary Formulations
                </h3>
                <p className="text-[13px] text-[#666666] leading-relaxed font-sans">
                  Tuna, chicken, and liver-flavored oral liquids, tiny gel capsules, and transdermal ear pens tailored to pets.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-semibold text-seed-red">
                Species-Specific Flavoring
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Step 3: Refill Synchronization & Blister Packaging */}
      <section id="sync" className="scroll-mt-24 border-b border-[#EAE6DF] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-[32px] border border-[#EAE6DF] bg-[#F8F6F2] p-8 sm:p-10 shadow-xs space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-seed-red shadow-xs border border-[#EAE6DF]">
                    <CalendarSync className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#222222]">The MedSync Advantage</h3>
                    <p className="text-[12px] text-[#7C7C7C]">Eliminate the monthly pharmacy scramble</p>
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="rounded-2xl bg-white p-4 border border-[#EAE6DF]">
                    <p className="text-[12px] uppercase font-bold text-seed-red tracking-wider">Before AIRO Sync</p>
                    <p className="text-[13px] text-[#555555] mt-1">4–6 separate pharmacy visits each month, random refill dates, running out over the weekend.</p>
                  </div>

                  <div className="rounded-2xl bg-seed-red/10 p-4 border border-seed-red/20">
                    <p className="text-[12px] uppercase font-bold text-seed-red tracking-wider">With AIRO Sync</p>
                    <p className="text-[13px] text-[#222222] font-medium mt-1">1 single delivery or pickup every 30 or 90 days. All medications packaged and aligned.</p>
                  </div>
                </div>

                <div className="pt-2 text-[13px] text-[#555555] leading-relaxed">
                  Our pharmacists conduct a monthly clinical interaction check before synchronizing each cycle.
                </div>
              </div>
            </div>

            {/* Text Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
                Step 03 • Medication Adherence
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#222222] leading-tight">
                All Your Medications. <span className="text-seed-red">One Synchronized Date.</span>
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#555555] leading-relaxed font-sans">
                Managing chronic maintenance therapies shouldn’t require a spreadsheet. We align all your active prescriptions so they renew together on the exact day you choose.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Multi-Dose Blister Packs:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">Never question if you took your morning or evening pill. We offer organized, tamper-evident blister packaging.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Proactive Physician Renewal:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">We automatically request refills from your doctor 7 days before your cycle ends so therapy is never interrupted.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Polypharmacy Review:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">One-on-one clinical review to identify drug interactions, eliminate duplicates, and reduce unnecessary costs.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a href={tokens.brand.phoneHref}>
                  <Button variant="outline" size="md" className="rounded-full gap-2 font-semibold">
                    <Phone className="h-4 w-4 text-seed-red" aria-hidden="true" />
                    <span>Ask About Medication Sync: (843) 640-3036</span>
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Step 4: Local Charleston Delivery */}
      <section id="delivery" className="scroll-mt-24 border-b border-[#EAE6DF] bg-[#F8F6F2] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-xs">
                Step 04 • Direct to Your Door
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#222222] leading-tight">
                Doorstep Courier Delivery <span className="text-seed-red">Across Charleston.</span>
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#555555] leading-relaxed font-sans">
                Skip traffic, parking, and pharmacy waiting lines. We deliver maintenance medications, compounded formulations, and synchronized refills directly to your home or office.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <Truck className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Same-Day & Scheduled Delivery:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">Coordinated delivery times confirmed via direct telephone call before dispatch.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Climate & Tamper Protected:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">Temperature-monitored packaging ensures compound integrity from our West Ashley laboratory to your door.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#222222] font-semibold text-[15px]">Local Lowcountry Coverage:</strong>{' '}
                    <span className="text-[#555555] text-[15px]">Serving West Ashley, Historic Charleston, Mount Pleasant, James Island, Johns Island, North Charleston, and Daniel Island.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a href={tokens.brand.phoneHref}>
                  <Button variant="primary" size="lg" className="rounded-full gap-2 shadow-sm font-semibold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Schedule Delivery: (843) 640-3036</span>
                  </Button>
                </a>
              </div>
            </div>

            {/* Visual Column */}
            <div className="lg:col-span-5">
              <div className="rounded-[32px] bg-white p-8 sm:p-10 border border-[#EAE6DF] shadow-sm">
                <h3 className="font-sans text-[20px] font-bold text-[#222222] mb-4">
                  Charleston Delivery Zone
                </h3>
                <p className="text-[14px] text-[#555555] mb-6 leading-relaxed">
                  Our professional couriers dispatch daily from our centrally located facility at 1027 Physicians Dr in West Ashley:
                </p>

                <div className="grid grid-cols-2 gap-3 text-[13px] font-semibold text-[#333333]">
                  <div className="flex items-center gap-2 bg-[#F8F6F2] p-2.5 rounded-xl border border-[#EAE6DF]">
                    <span className="h-2 w-2 rounded-full bg-seed-red shrink-0" />
                    <span>West Ashley</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F8F6F2] p-2.5 rounded-xl border border-[#EAE6DF]">
                    <span className="h-2 w-2 rounded-full bg-seed-red shrink-0" />
                    <span>Downtown Charleston</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F8F6F2] p-2.5 rounded-xl border border-[#EAE6DF]">
                    <span className="h-2 w-2 rounded-full bg-seed-red shrink-0" />
                    <span>Mount Pleasant</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F8F6F2] p-2.5 rounded-xl border border-[#EAE6DF]">
                    <span className="h-2 w-2 rounded-full bg-seed-red shrink-0" />
                    <span>James Island</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F8F6F2] p-2.5 rounded-xl border border-[#EAE6DF]">
                    <span className="h-2 w-2 rounded-full bg-seed-red shrink-0" />
                    <span>Johns Island</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F8F6F2] p-2.5 rounded-xl border border-[#EAE6DF]">
                    <span className="h-2 w-2 rounded-full bg-seed-red shrink-0" />
                    <span>Daniel Island</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] text-[#7C7C7C]">
                  Outside this immediate area? Call us to confirm coverage for your specific Lowcountry address.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Insurance & Upfront Pricing */}
      <section id="insurance" className="scroll-mt-24 border-b border-[#EAE6DF] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
              {"// PRICING TRANSPARENCY"}
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#222222] leading-tight">
              Insurance Accepted. <span className="text-seed-red">Price Told Up Front.</span>
            </h2>
            <p className="mt-4 text-[16px] sm:text-[18px] text-[#555555] leading-relaxed font-sans">
              We believe you have the right to know your medication costs before your prescription is dispensed. We work with all major plans and explore every avenue to keep your care affordable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-[24px] bg-[#F8F6F2] p-6 border border-[#EAE6DF] flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-4 shadow-xs">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  Medicare Part D
                </h3>
                <p className="text-[13px] text-[#555555] leading-relaxed font-sans">
                  We contract with Medicare Part D plans and guide seniors through the coverage gap to optimize out-of-pocket expenses.
                </p>
              </div>
              <div className="mt-6 text-[12px] font-semibold text-seed-red">
                Senior Coverage Support
              </div>
            </div>

            <div className="rounded-[24px] bg-[#F8F6F2] p-6 border border-[#EAE6DF] flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-4 shadow-xs">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  Commercial Plans & PBMs
                </h3>
                <p className="text-[13px] text-[#555555] leading-relaxed font-sans">
                  Full participation with major employer health plans, BlueCross BlueShield, Express Scripts, CVS Caremark, and OptumRx.
                </p>
              </div>
              <div className="mt-6 text-[12px] font-semibold text-seed-red">
                Major Networks Accepted
              </div>
            </div>

            <div className="rounded-[24px] bg-[#F8F6F2] p-6 border border-[#EAE6DF] flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-4 shadow-xs">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  SC Medicaid (Healthy Connections)
                </h3>
                <p className="text-[13px] text-[#555555] leading-relaxed font-sans">
                  Enrolled provider for South Carolina Healthy Connections Medicaid and affiliated managed care organizations.
                </p>
              </div>
              <div className="mt-6 text-[12px] font-semibold text-seed-red">
                Medicaid Enrolled Provider
              </div>
            </div>

            <div className="rounded-[24px] bg-[#F8F6F2] p-6 border border-[#EAE6DF] flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-4 shadow-xs">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-2 font-sans">
                  HSA & FSA Debit Cards
                </h3>
                <p className="text-[13px] text-[#555555] leading-relaxed font-sans">
                  Easily pay for eligible prescription copays, custom compounds, and medical supplies using your Health Savings or Flexible Spending card.
                </p>
              </div>
              <div className="mt-6 text-[12px] font-semibold text-seed-red">
                Pre-Tax Healthcare Funds
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[24px] bg-white p-6 sm:p-8 border border-[#EAE6DF] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-[16px] font-bold text-[#222222]">Uninsured or Underinsured? Transparent Cash Pricing Available.</h4>
              <p className="text-[14px] text-[#666666]">We offer affordable 30-day and 90-day generic options, manufacturer copay card guidance, and transparent compound pricing.</p>
            </div>
            <a href={tokens.brand.phoneHref} className="shrink-0">
              <Button variant="outline" size="md" className="rounded-full gap-2 font-semibold">
                <Phone className="h-4 w-4 text-seed-red" aria-hidden="true" />
                <span>Verify Insurance: (843) 640-3036</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* 7. Process FAQs Accordion (Semantic HTML5 Details/Summary) */}
      <section id="faqs" className="scroll-mt-24 border-b border-[#EAE6DF] bg-[#F8F6F2] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-xs">
              Help & Clarification
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#222222]">
              Frequently Asked Questions.
            </h2>
            <p className="mt-3 text-[16px] text-[#555555]">
              Everything you need to know about our pharmacy services, transfer protocol, and patient privacy.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-[20px] bg-white border border-[#EAE6DF] transition-all duration-200 overflow-hidden shadow-2xs open:shadow-sm"
              >
                <summary className="flex cursor-pointer items-center justify-between p-6 text-[17px] font-bold text-[#222222] list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red group-hover:text-seed-red">
                  <span>{faq.question}</span>
                  <div className="h-8 w-8 rounded-full bg-[#F8F6F2] flex items-center justify-center text-[#555555] group-hover:text-seed-red group-open:rotate-180 transition-transform shrink-0 ml-4">
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </div>
                </summary>
                <div className="px-6 pb-6 pt-1 text-[15px] text-[#555555] leading-relaxed border-t border-[#F8F6F2]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pre-Footer Billboard CTA */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1360px]">
          <div className="relative overflow-hidden rounded-[36px] bg-[#1A1A1A] text-white min-h-[460px] flex items-center justify-center p-6 sm:p-12 lg:p-16">
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/airo-pharmacy-storefront-landscape.jpg"
                alt="AIRO Pharmacy facility and storefront in Charleston, SC"
                fill
                priority
                className="object-cover object-center filter brightness-[0.45] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="rounded-[28px] bg-black/40 backdrop-blur-2xl border border-white/25 p-8 sm:p-12 shadow-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-white mb-6">
                  Ready to Experience Personal Care?
                </div>
                <h2 className="font-sans text-[30px] sm:text-[42px] font-bold tracking-tight text-white leading-tight mb-4">
                  Experience Pharmacy the Way <br />
                  <span className="italic font-normal">It Was Meant to Be.</span>
                </h2>
                <p className="text-[15px] sm:text-[16px] text-white/80 leading-relaxed font-sans mb-8">
                  Call our Charleston clinical team today or visit our West Ashley consultation suite. We look forward to caring for you and your family.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href={tokens.brand.phoneHref} className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full sm:w-auto gap-2 text-[15px] font-semibold rounded-full px-8 py-3.5 shadow-lg bg-seed-red text-white hover:bg-seed-red-dark"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call (843) 640-3036</span>
                    </Button>
                  </a>
                  <Link href="/about" className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto gap-2 text-[15px] font-semibold rounded-full px-8 py-3.5 bg-white/10 text-white border-white/30 hover:bg-white/20"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>About Our Facility</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
