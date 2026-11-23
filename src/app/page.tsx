import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Truck,
  CalendarCheck,
  Sparkles,
  HeartPulse,
  Activity,
  PawPrint,
  Building2,
  ChevronDown,
  Clock,
  MapPin,
  Stethoscope,
  Award,
  Users,
  Shield,
  FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `AIRO Pharmacy | Community & Compounding Pharmacy in Charleston, SC`,
  description:
    'Experience modern pharmacy care: custom USP <795> compounding, 2-minute phone prescription transfers, monthly refill synchronization, and same-day Charleston delivery.',
};

const FAQS = [
  {
    question: 'What makes AIRO Pharmacy different from big-box retail chain pharmacies?',
    answer:
      'Unlike high-volume retail chains where patients wait in long lines and navigate automated phone trees, AIRO Pharmacy operates as a true clinical apothecary. You speak directly to our licensed South Carolina pharmacists on the first ring, your maintenance medications are synchronized to a single monthly delivery date, and we formulate customized non-sterile compounds on-site in our West Ashley laboratory.',
  },
  {
    question: 'How do I transfer my prescriptions in under 2 minutes over the phone?',
    answer:
      'Transferring is completely effortless with zero web forms or online paperwork. Simply call our Charleston team at (843) 640-3036 with your name, date of birth, and the name of your current pharmacy. Our licensed staff handles all communication directly with your previous pharmacy to transfer your active refills.',
  },
  {
    question: 'Does AIRO Pharmacy accept commercial insurance and Medicare Part D?',
    answer:
      'Yes. We contract with most major commercial insurance providers, pharmacy benefit managers (PBMs), Medicare Part D prescription drug plans, and South Carolina Healthy Connections (Medicaid). We also accept HSA and FSA debit cards and always verify your copay upfront before dispensing.',
  },
  {
    question: 'How do physicians and medical practices send prescriptions electronically?',
    answer:
      'Prescribers can transmit electronic prescriptions directly through standard certified EHR networks including Surescripts by searching for "AIRO Pharmacy" in Charleston, SC 29414 or locating our physical address at 1027 Physicians Dr, Suite 215.',
  },
  {
    question: 'What types of custom compounding do you prepare on-site?',
    answer:
      'Our cleanroom-standard non-sterile laboratory complies with USP <795> guidelines. We compound allergen-free and dye-free capsules, bioidentical hormone replacement therapy (BHRT), pediatric flavored suspensions, topical dermatological treatments, and custom veterinary medications for pets.',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[#FAF7F2] text-[#1A1715]">
      {/* =========================================================================
          1. HERO SECTION (Full-Bleed Pharmacist Hero with 2000px Max-Width Content)
          ========================================================================= */}
      <section className="relative w-full overflow-hidden min-h-[640px] sm:min-h-[720px] lg:min-h-[820px] flex items-center border-b border-[#EAE6DF] bg-[#FAF7F2]">
        {/* Full-width Background Image with 30% White Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-pharmacist-counter.jpg"
            alt="AIRO Pharmacy licensed clinical pharmacist in Charleston consultation suite"
            fill
            priority
            className="object-cover object-[75%_20%] sm:object-[80%_20%] lg:object-[85%_20%]"
          />
          {/* 30% White Overlay across the hero section */}
          <div
            className="absolute inset-0 bg-white/30 pointer-events-none z-[1]"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
          />
        </div>

        {/* Content Container (2000px Max-Width with Original Brand Copy) */}
        <div className="relative z-10 w-full max-w-[2000px] mx-auto px-6 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-16 sm:pb-24">
          <div className="max-w-2xl lg:max-w-3xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE6DF] bg-white/95 backdrop-blur-md px-4 py-1.5 text-[12px] font-bold tracking-wider uppercase text-seed-red shadow-xs mb-6 w-fit">
              {"// INDEPENDENT CLINICAL CARE"}
            </div>

            {/* Headline (Original Content) */}
            <h1 className="font-sans text-[40px] sm:text-[58px] lg:text-[70px] font-bold tracking-tight text-[#1A1715] leading-[1.08] mb-6">
              Personalized Medicine <br className="hidden sm:inline" />
              <span className="text-seed-red font-normal italic font-serif">&amp; Custom Care</span> <br className="hidden sm:inline" />
              Built Around You.
            </h1>

            {/* Description (Original Content) */}
            <p className="font-sans text-[18px] sm:text-[21px] text-[#3A3530] leading-relaxed mb-8 max-w-2xl font-normal">
              Cleanroom compounding, bioidentical hormones, and concierge medication synchronization in Charleston. Direct access to your licensed clinical pharmacist — zero automated barriers.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <a href={tokens.brand.phoneHref} className="inline-flex">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto gap-2.5 text-[15px] font-semibold rounded-full px-8 py-4 shadow-lg bg-seed-red text-white hover:bg-seed-red-dark group border border-seed-red"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call (843) 640-3036 to Transfer</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Button>
              </a>

              <Link href="/how-it-works" className="inline-flex">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto gap-2 text-[15px] font-semibold rounded-full px-7 py-4 bg-white/95 text-[#1A1715] hover:bg-white border-[#EAE6DF] shadow-xs"
                >
                  <span>How Care Works</span>
                  <ArrowUpRight className="h-4 w-4 text-seed-red" aria-hidden="true" />
                </Button>
              </Link>
            </div>

            {/* Reassurance Pills (Original Content) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] sm:text-[14px] text-[#4A4540] font-medium">
              <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-[#EAE6DF]/70">
                <CheckCircle2 className="h-4 w-4 text-seed-red" aria-hidden="true" />
                Zero Web Forms
              </span>
              <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-[#EAE6DF]/70">
                <CheckCircle2 className="h-4 w-4 text-seed-red" aria-hidden="true" />
                2-Min Phone Onboarding
              </span>
              <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-[#EAE6DF]/70">
                <CheckCircle2 className="h-4 w-4 text-seed-red" aria-hidden="true" />
                100% HIPAA Safe Harbor
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. THREE TRUST METRICS BAR (Hims Labs Style)
          ========================================================================= */}
      <section className="bg-white py-8 px-4 sm:px-6 lg:px-8 border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EAE6DF] text-center">
            <div className="py-4 md:py-0 md:px-6">
              <p className="text-[32px] sm:text-[38px] font-bold text-[#1A1715] tracking-tight font-sans">
                100%
              </p>
              <p className="text-[14px] font-semibold text-seed-red mt-1">Licensed SC Pharmacists</p>
              <p className="text-[12px] text-[#7A7570] mt-0.5">South Carolina Board of Pharmacy Regulated</p>
            </div>

            <div className="py-4 md:py-0 md:px-6">
              <p className="text-[32px] sm:text-[38px] font-bold text-[#1A1715] tracking-tight font-sans">
                24–48 Hr
              </p>
              <p className="text-[14px] font-semibold text-seed-red mt-1">Compounding Turnaround</p>
              <p className="text-[12px] text-[#7A7570] mt-0.5">Cleanroom Non-Sterile Custom Formulations</p>
            </div>

            <div className="py-4 md:py-0 md:px-6">
              <p className="text-[32px] sm:text-[38px] font-bold text-[#1A1715] tracking-tight font-sans">
                Same-Day
              </p>
              <p className="text-[14px] font-semibold text-seed-red mt-1">Charleston Courier Delivery</p>
              <p className="text-[12px] text-[#7A7570] mt-0.5">West Ashley, Downtown, Mt. Pleasant, Islands</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. THREE-STEP PROCESS CARDS ("How Your Care Works" - Hims Labs Style)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="how-it-works-preview">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Simple &amp; Personal
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              How your care works.
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              No apps, no passwords, no online paperwork. Healthcare delivered with personal pharmacist attention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Step 1 */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
              <div>
                <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red font-bold text-[14px] shadow-2xs mb-6">
                  01
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  2-Minute Phone Transfer or e-Rx
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed mb-6 font-sans">
                  Call our team at (843) 640-3036. We coordinate directly with your previous pharmacy or receive your doctor&apos;s electronic prescription via certified Surescripts.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 border border-[#E8E2D8]">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">Zero Web Forms</p>
                <p className="text-[13px] font-semibold text-[#1A1715] mt-0.5">Surescripts: AIRO PHARMACY</p>
                <p className="text-[11px] text-[#7A7570]">Charleston, SC 29414</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
              <div>
                <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red font-bold text-[14px] shadow-2xs mb-6">
                  02
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  Precision USP &lt;795&gt; Compounding
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed mb-6 font-sans">
                  Tailored dosages, allergen-free capsules, bioidentical hormones, and flavored pediatric suspensions formulated in our West Ashley laboratory.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 border border-[#E8E2D8]">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">Cleanroom Standard</p>
                <p className="text-[13px] font-semibold text-[#1A1715] mt-0.5">USP &lt;795&gt; Compliant</p>
                <p className="text-[11px] text-[#7A7570]">Analytical Lot Logging &amp; Potency</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
              <div>
                <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red font-bold text-[14px] shadow-2xs mb-6">
                  03
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  Doorstep Delivery or Suite Pickup
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed mb-6 font-sans">
                  Temperature-monitored courier delivery straight to your door across Charleston, or convenient pickup at our West Ashley medical suite.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 border border-[#E8E2D8]">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">Same-Day Courier</p>
                <p className="text-[13px] font-semibold text-[#1A1715] mt-0.5">Tamper-Evident Packaging</p>
                <p className="text-[11px] text-[#7A7570]">Coordinated Telephone Dispatch</p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a href={tokens.brand.phoneHref}>
              <Button variant="primary" size="lg" className="rounded-full gap-2 font-semibold shadow-xs">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call (843) 640-3036 to Get Started</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. WHAT WE FORMULATE & SPECIALIZE IN (Hims Labs 4-Column Panel Grid)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-white border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] mb-3">
                {"// CLINICAL SPECIALTIES"}
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#1A1715] leading-tight">
                What we formulate &amp; specialize in.
              </h2>
              <p className="mt-2 text-[16px] text-[#5A5550] max-w-xl">
                When standard commercially manufactured drugs fall short, our cleanroom lab compounds exact clinical formulations.
              </p>
            </div>

            <Link href="/how-it-works#compounding" className="mt-4 sm:mt-0 inline-flex items-center gap-1 text-[14px] font-semibold text-seed-red hover:underline">
              <span>View Compounding Details</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Panel 1: Dermatology */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Dermatology &amp; Skin Care
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  Custom topical formulas, acne therapies, scar minimization gels, and anhydrous ointments.
                </p>
                <div className="space-y-1.5 text-[12px] font-medium text-[#444444]">
                  <p className="flex items-center gap-1.5">• Custom Acne Regimens</p>
                  <p className="flex items-center gap-1.5">• Scar Reduction Gels</p>
                  <p className="flex items-center gap-1.5">• Non-Comedogenic Bases</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-bold text-seed-red">
                Dye-Free • Hypoallergenic
              </div>
            </div>

            {/* Panel 2: BHRT */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <HeartPulse className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Bioidentical Hormones (BHRT)
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  Customized estrogen, progesterone, and thyroid support formulated per clinician orders.
                </p>
                <div className="space-y-1.5 text-[12px] font-medium text-[#444444]">
                  <p className="flex items-center gap-1.5">• Natural Progesterone</p>
                  <p className="flex items-center gap-1.5">• Estradiol &amp; Estriol Creams</p>
                  <p className="flex items-center gap-1.5">• Compounded Thyroid (T3/T4)</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-bold text-seed-red">
                Physiologic Exact Dosing
              </div>
            </div>

            {/* Panel 3: Metabolic */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Weight &amp; Metabolic Care
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  Physician-guided metabolic protocols, customized peptide formulas, and supportive wellness solutions.
                </p>
                <div className="space-y-1.5 text-[12px] font-medium text-[#444444]">
                  <p className="flex items-center gap-1.5">• Metabolic Protocols</p>
                  <p className="flex items-center gap-1.5">• Customized Peptides</p>
                  <p className="flex items-center gap-1.5">• Refill Synchronization</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-bold text-seed-red">
                Clinician Collaborative
              </div>
            </div>

            {/* Panel 4: Pediatric & Veterinary */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <PawPrint className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Pediatric &amp; Veterinary
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  Kid-friendly natural flavoring and species-specific veterinary chews and ear pens.
                </p>
                <div className="space-y-1.5 text-[12px] font-medium text-[#444444]">
                  <p className="flex items-center gap-1.5">• Dye-Free Liquid Syrups</p>
                  <p className="flex items-center gap-1.5">• Tuna/Chicken Flavored Chews</p>
                  <p className="flex items-center gap-1.5">• Transdermal Pet Ear Pens</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] text-[12px] font-bold text-seed-red">
                Sugar-Free Options
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. EDITORIAL QUOTE & CLINICAL STAT SPLIT (Hims Labs Style)
          ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Textured Editorial Quote */}
            <div className="lg:col-span-6 rounded-[32px] bg-[#EBE4D8] p-8 sm:p-12 border border-[#DFD7CA] flex flex-col justify-between min-h-[320px]">
              <span className="text-[12px] font-bold uppercase tracking-widest text-seed-red font-sans">
                Our Practice Standard
              </span>
              <p className="my-6 font-serif text-[26px] sm:text-[34px] italic text-[#1A1715] leading-snug">
                &ldquo;{tokens.brand.tagline}&rdquo;
              </p>
              <p className="text-[13px] text-[#6A645E] font-medium">
                AIRO Pharmacy • West Ashley Medical District, Charleston SC
              </p>
            </div>

            {/* Right: Key Turnaround & Review Stat */}
            <div className="lg:col-span-6 rounded-[32px] bg-white p-8 sm:p-12 border border-[#EAE6DF] flex flex-col justify-between min-h-[320px] shadow-2xs">
              <div>
                <p className="text-[44px] sm:text-[56px] font-bold text-[#1A1715] font-sans tracking-tight">
                  24–48 Hr
                </p>
                <h3 className="font-sans text-[22px] font-bold text-[#1A1715] mt-1 mb-3">
                  Rapid custom compounding turnaround with direct clinician review.
                </h3>
                <p className="text-[15px] text-[#5A5550] leading-relaxed">
                  Every formulation undergoes lot verification, precision analytical balance calibration, and direct review by a licensed South Carolina clinical pharmacist before dispensing.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAE6DF]">
                <a href={tokens.brand.phoneHref} className="inline-flex items-center gap-2 text-[14px] font-bold text-seed-red hover:underline">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Speak with our lab team: (843) 640-3036</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. LIFESTYLE SPLIT WITH FLOATING CLINICIAN BUBBLE (Hims Labs Style)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-white border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Text & Lifestyle Points */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
                Targeted to Your Lifestyle
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#1A1715] leading-tight">
                Pharmacy care designed around your life.
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#5A5550] leading-relaxed font-sans">
                Stop reorganizing your schedule around the drugstore. We synchronize all your family medications into one single delivery, packaged for simplicity.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[15px] text-[#1A1715] font-medium">
                    Single synchronized monthly delivery date for all chronic maintenance prescriptions.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[15px] text-[#1A1715] font-medium">
                    Pre-sorted multi-dose blister packaging: morning, noon, and evening clearly marked.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[15px] text-[#1A1715] font-medium">
                    Temperature-controlled courier transport direct to your Charleston home or office.
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <a href={tokens.brand.phoneHref}>
                  <Button variant="primary" size="md" className="rounded-full gap-2 font-semibold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call to Sync Prescriptions</span>
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Visual with Floating Doctor/Pharmacist Bubble */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] w-full rounded-[32px] overflow-hidden border border-[#EAE6DF] shadow-md bg-[#FAF7F2]">
                <Image
                  src="/images/charleston-roots.jpg"
                  alt="Charleston Lowcountry scenery representing community pharmacy care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

                {/* Floating Clinician Message Bubble */}
                <div className="absolute bottom-6 inset-x-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-white/40 shadow-xl">
                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-full bg-seed-red text-white flex items-center justify-center font-bold text-[13px] shrink-0">
                      Rx
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-[13px] font-bold text-[#1A1715]">Licensed Clinical Pharmacist</p>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          Verified Order
                        </span>
                      </div>
                      <p className="text-[13px] text-[#444444] mt-1 leading-snug">
                        &ldquo;Your custom dye-free compound is prepared and scheduled for afternoon courier delivery in West Ashley.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. THE COMPARISON MATRIX ("How We Compare" - Hims Labs Style)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="comparison">
        <div className="w-full max-w-[1100px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Clear Differentiation
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              How we compare.
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              See why patients, families, and prescribing physicians across Charleston choose independent care over retail chains.
            </p>
          </div>

          {/* Comparison Table Container */}
          <div className="rounded-[28px] bg-white border border-[#EAE6DF] shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 border-b border-[#EAE6DF] bg-[#FAF7F2] p-5 sm:p-6 text-[14px] font-bold text-[#1A1715]">
              <div className="col-span-6 sm:col-span-6">Clinical Standard</div>
              <div className="col-span-3 sm:col-span-3 text-center text-seed-red">AIRO Pharmacy</div>
              <div className="col-span-3 sm:col-span-3 text-center text-[#7A7570]">Retail Chains</div>
            </div>

            <div className="divide-y divide-[#EAE6DF]">
              {/* Row 1 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px]">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Direct Pharmacist Telephone Access
                  <span className="block text-[12px] text-[#7A7570] font-normal">Speak with a clinician on first ring</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-seed-red" aria-hidden="true" />
                  <span className="text-[11px] font-bold text-seed-red mt-1">Direct Line</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98]" aria-hidden="true" />
                  <span className="text-[11px] mt-1">Automated Phone Loop</span>
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px] bg-[#FAF7F2]/40">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  USP &lt;795&gt; Compounding Cleanroom
                  <span className="block text-[12px] text-[#7A7570] font-normal">Tailored strengths, dye-free &amp; BHRT</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-seed-red" aria-hidden="true" />
                  <span className="text-[11px] font-bold text-seed-red mt-1">On-Site Lab</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98]" aria-hidden="true" />
                  <span className="text-[11px] mt-1">Pre-Packaged Only</span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px]">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Prescription Transfer Workflow
                  <span className="block text-[12px] text-[#7A7570] font-normal">Zero web forms or tedious account setup</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-seed-red" aria-hidden="true" />
                  <span className="text-[11px] font-bold text-seed-red mt-1">2-Min Phone Call</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98]" aria-hidden="true" />
                  <span className="text-[11px] mt-1">Online Forms &amp; Lines</span>
                </div>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px] bg-[#FAF7F2]/40">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Medication Synchronization (MedSync)
                  <span className="block text-[12px] text-[#7A7570] font-normal">All maintenance prescriptions filled together</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-seed-red" aria-hidden="true" />
                  <span className="text-[11px] font-bold text-seed-red mt-1">1 Day / Month</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98]" aria-hidden="true" />
                  <span className="text-[11px] mt-1">Multiple Trips / Month</span>
                </div>
              </div>

              {/* Row 5 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px]">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Charleston Doorstep Delivery
                  <span className="block text-[12px] text-[#7A7570] font-normal">Climate-protected courier transport</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-seed-red" aria-hidden="true" />
                  <span className="text-[11px] font-bold text-seed-red mt-1">Dedicated Courier</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98]" aria-hidden="true" />
                  <span className="text-[11px] mt-1">Slow Mail / Pickup</span>
                </div>
              </div>

              {/* Row 6 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px] bg-[#FAF7F2]/40">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Insurance Verification &amp; Transparent Pricing
                  <span className="block text-[12px] text-[#7A7570] font-normal">Medicare, Medicaid, and commercial plans</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-seed-red" aria-hidden="true" />
                  <span className="text-[11px] font-bold text-seed-red mt-1">Upfront Copays</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98]" aria-hidden="true" />
                  <span className="text-[11px] mt-1">Surprise Copays</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a href={tokens.brand.phoneHref}>
              <Button variant="primary" size="lg" className="rounded-full gap-2 font-semibold shadow-xs">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Switch to AIRO: (843) 640-3036</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. CLINICAL SYSTEM SECTION (Nude Luxury Apothecary Palette)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-[#F4EFE6] text-[#1A1715] border-b border-[#E5DDCF]">
        <div className="w-full max-w-[1360px] mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-white/90 px-4 py-1.5 text-[12px] font-bold text-seed-red tracking-wider uppercase shadow-2xs mb-6">
            THE AIRO CARE STANDARD
          </div>
          <h2 className="font-sans text-[32px] sm:text-[48px] font-bold tracking-tight text-[#1A1715] leading-tight max-w-2xl mx-auto mb-4">
            A complete clinical care system built around you.
          </h2>
          <p className="text-[16px] text-[#5A5550] max-w-xl mx-auto mb-16 leading-relaxed">
            Bringing together cleanroom pharmaceutical formulation, synchronized maintenance care, and personal clinical telephony.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="rounded-[28px] bg-white p-8 border border-[#E5DDCF] shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-11 w-11 rounded-full bg-[#F4EFE6] text-seed-red flex items-center justify-center mb-5 shadow-2xs">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  USP &lt;795&gt; Formulations
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed">
                  Analytical precision balances, micro-blending instruments, and batch potency records for individualized safety.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F2ECE1] text-[12px] font-bold text-seed-red">
                100% Licensed SC Pharmacists
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-[#E5DDCF] shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-11 w-11 rounded-full bg-[#F4EFE6] text-seed-red flex items-center justify-center mb-5 shadow-2xs">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  MedSync Adherence
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed">
                  All active prescriptions aligned to one single delivery date, with tamper-evident multi-dose blister packaging.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F2ECE1] text-[12px] font-bold text-seed-red">
                Zero Interruptions in Therapy
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-[#E5DDCF] shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-11 w-11 rounded-full bg-[#F4EFE6] text-seed-red flex items-center justify-center mb-5 shadow-2xs">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  Direct Clinician Telephony
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed">
                  Call and speak directly with your pharmacist on the first ring. Discuss interactions, side effects, and custom dosing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F2ECE1] text-[12px] font-bold text-seed-red">
                Direct Telephony • No Menus
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. CLINICAL LEADERSHIP & MEDICAL PARTNERS (Hims Labs Style)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="clinical-team">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Clinical Excellence
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              Led by leaders in pharmacy &amp; medicine.
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              Our licensed South Carolina clinical pharmacists collaborate directly with Charleston physicians every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Card 1: Lead Clinical Pharmacist */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-xs shrink-0">
                    <Image
                      src="/images/pharmacist-counseling.jpg"
                      alt="Licensed South Carolina clinical compounding pharmacist"
                      fill
                      sizes="64px"
                      loading="eager"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[18px] font-bold text-[#1A1715]">
                      Clinical Pharmacy Lead
                    </h3>
                    <p className="text-[12px] font-semibold text-seed-red">
                      PharmD • Licensed SC Pharmacist
                    </p>
                    <p className="text-[11px] text-[#7A7570]">USP &lt;795&gt; Lab Director</p>
                  </div>
                </div>

                <p className="font-serif italic text-[15px] text-[#333333] leading-relaxed">
                  &ldquo;We practice pharmacy the way it was originally intended — taking the time to formulate individual solutions when commercial manufacturing cannot meet a patient&apos;s unique clinical needs.&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DFD7CA] text-[12px] text-[#6A645E]">
                South Carolina Board of Pharmacy Regulated
              </div>
            </div>

            {/* Card 2: Physician Practice Partner */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-xs shrink-0">
                    <Image
                      src="/images/pharmacist-consultant.jpg"
                      alt="Clinical medical partner in Charleston SC"
                      fill
                      sizes="64px"
                      loading="eager"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[18px] font-bold text-[#1A1715]">
                      Medical Practice Collaborator
                    </h3>
                    <p className="text-[12px] font-semibold text-seed-red">
                      MD • Charleston Clinical Practice
                    </p>
                    <p className="text-[11px] text-[#7A7570]">West Ashley Medical District</p>
                  </div>
                </div>

                <p className="font-serif italic text-[15px] text-[#333333] leading-relaxed">
                  &ldquo;Having an independent, USP-compliant compounding lab right here in West Ashley allows us to prescribe exact dosages and tailored therapies with complete clinical confidence.&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DFD7CA] text-[12px] text-[#6A645E]">
                Certified Surescripts Electronic Prescribing Partner
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          10. BENTO RESULTS & SOCIAL PROOF GRID (Hims Labs Style)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-white border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
              Measurable Outcomes
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              Real results you can count on.
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              Independent care trusted by patients, families, and healthcare practices across Charleston.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Box 1: Adherence Stat */}
            <div className="rounded-[28px] bg-[#FAF7F2] p-8 border border-[#EAE6DF] flex flex-col justify-between shadow-2xs">
              <span className="text-[12px] font-bold uppercase tracking-wider text-seed-red">Adherence Metric</span>
              <div className="my-6">
                <p className="text-[48px] sm:text-[56px] font-bold text-[#1A1715] tracking-tight font-sans">98%</p>
                <p className="text-[14px] text-[#5A5550] mt-1 font-medium leading-relaxed">
                  Reported medication adherence rate among patients enrolled in our monthly refill sync program.
                </p>
              </div>
              <div className="text-[12px] font-semibold text-seed-red">
                MedSync Adherence
              </div>
            </div>

            {/* Box 2: Visual Packaging */}
            <div className="relative rounded-[28px] overflow-hidden border border-[#EAE6DF] shadow-2xs min-h-[260px]">
              <Image
                src="/images/delivery-care.jpg"
                alt="Tamper-evident courier packaging for Charleston medication delivery"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                loading="eager"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">Lowcountry Courier</p>
                <p className="text-[15px] font-bold text-white mt-0.5">Tamper-Evident Delivery</p>
                <p className="text-[12px] text-white/80 mt-1">Temperature-controlled packaging</p>
              </div>
            </div>

            {/* Box 3: Volume & Experience */}
            <div className="rounded-[28px] bg-[#FAF7F2] p-8 border border-[#EAE6DF] flex flex-col justify-between shadow-2xs">
              <span className="text-[12px] font-bold uppercase tracking-wider text-seed-red">Prescription Volume</span>
              <div className="my-6">
                <p className="text-[48px] sm:text-[56px] font-bold text-[#1A1715] tracking-tight font-sans">10k+</p>
                <p className="text-[14px] text-[#5A5550] mt-1 font-medium leading-relaxed">
                  Prescriptions dispensed and reviewed by licensed South Carolina pharmacists at our facility.
                </p>
              </div>
              <div className="text-[12px] font-semibold text-seed-red">
                Charleston Apothecary
              </div>
            </div>

            {/* Box 4: Zero PHI Guarantee */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 text-[#1A1715] border border-[#E8E2D8] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
              <span className="text-[12px] font-bold uppercase tracking-wider text-seed-red">HIPAA Safe Harbor</span>
              <div className="my-6">
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-3 shadow-2xs">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-[20px] font-bold text-[#1A1715]">Zero Online Forms</p>
                <p className="text-[13px] text-[#5A5550] mt-1 leading-relaxed">
                  We protect your privacy by keeping all medical and prescription discussions strictly over direct telephony.
                </p>
              </div>
              <div className="text-[12px] font-semibold text-seed-red">
                100% Non-PHI Web Architecture
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          11. CLEAN HAIRLINE FAQ ACCORDION (Hims Labs Style)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="faqs">
        <div className="w-full max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Clear Guidance
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#1A1715]">
              Frequently Asked Questions.
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              Everything you need to know about transferring your prescriptions, compounding, and delivery.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-[20px] bg-white border border-[#EAE6DF] transition-all duration-200 overflow-hidden shadow-2xs open:shadow-xs"
              >
                <summary className="flex cursor-pointer items-center justify-between p-6 text-[17px] font-bold text-[#1A1715] list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red group-hover:text-seed-red">
                  <span>{faq.question}</span>
                  <div className="h-8 w-8 rounded-full bg-[#FAF7F2] flex items-center justify-center text-[#5A5550] group-hover:text-seed-red group-open:rotate-180 transition-transform shrink-0 ml-4">
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </div>
                </summary>
                <div className="px-6 pb-6 pt-1 text-[15px] text-[#5A5550] leading-relaxed border-t border-[#FAF7F2]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/how-it-works#faqs"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-seed-red hover:underline"
            >
              <span>View All Process &amp; Insurance FAQs</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          12. BOTTOM ATMOSPHERIC BILLBOARD CTA (Hims Labs Style)
          ========================================================================= */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="relative overflow-hidden rounded-[36px] bg-[#1A1715] text-white min-h-[480px] flex items-center justify-center p-6 sm:p-12 lg:p-16">
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/charleston-roots.jpg"
                alt="Charleston Lowcountry roots representing AIRO Pharmacy care"
                fill
                priority
                className="object-cover object-center filter brightness-[0.42] contrast-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/60" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="rounded-[28px] bg-black/45 backdrop-blur-2xl border border-white/25 p-8 sm:p-12 shadow-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-white mb-6">
                  Ready to Experience Personal Care?
                </div>
                <h2 className="font-sans text-[30px] sm:text-[44px] font-bold tracking-tight text-white leading-tight mb-4">
                  Experience Pharmacy the Way <br />
                  <span className="italic font-normal font-serif">It Was Meant to Be.</span>
                </h2>
                <p className="text-[15px] sm:text-[16px] text-white/80 leading-relaxed font-sans mb-8">
                  Call our Charleston clinical team today or visit our West Ashley consultation suite. Transferring takes less than 2 minutes over the phone with zero web forms.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href={tokens.brand.phoneHref} className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full sm:w-auto gap-2.5 text-[15px] font-semibold rounded-full px-8 py-3.5 shadow-lg bg-seed-red text-white hover:bg-seed-red-dark"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call (843) 640-3036 to Transfer</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </a>
                  <Link href="/about#location-hours" className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto gap-2 text-[15px] font-semibold rounded-full px-8 py-3.5 bg-white/10 text-white border-white/30 hover:bg-white/20"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>West Ashley Location</span>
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
