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
  title: 'Airo Pharmacy | Independent pharmacy in West Ashley, Charleston',
  description:
    'A pharmacist who answers the phone. Prescription transfers in one call, prior authorization help, refill sync with free local delivery, and custom-made medicines in West Ashley.',
};

const FAQS = [
  {
    question: 'Will I lose my refills if I switch?',
    answer:
      'No. Refills left on your prescriptions move with them. Controlled medicines have some limits, and we’ll explain those on the call.',
  },
  {
    question: 'Do I have to tell my doctor?',
    answer:
      'No. We let them know to send future prescriptions to Airo. Doctors can e-prescribe through Surescripts or fax (843) 459-7766.',
  },
  {
    question: 'Is my insurance accepted?',
    answer:
      'We take most commercial plans, Medicare Part D and SC Healthy Connections (Medicaid). We’ll confirm yours while you’re on the phone.',
  },
  {
    question: 'Will it cost more than a chain?',
    answer:
      'Usually your copay is the same, because your insurance sets it. We tell you the price before we fill.',
  },
  {
    question: 'What if I need something after 6 pm?',
    answer: '[Explain after-hours plan.]',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[#FAF7F2] text-[#1A1715]">
      {/* =========================================================================
          1. HERO SECTION (Fixed Viewport Height & UX Scaled Typography)
          ========================================================================= */}
      <section className="relative w-full overflow-hidden min-h-[100svh] lg:min-h-[min(100svh,960px)] flex items-center border-b border-[#EAE6DF] bg-[#FAF7F2]">
        {/* Full-width Background Image with 30% White Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-pharmacist-counter.jpg"
            alt="AIRO Pharmacy licensed clinical pharmacist in Charleston consultation suite"
            fill
            priority
            className="object-cover object-[75%_20%] sm:object-[80%_20%] lg:object-[84%_25%]"
          />
          {/* 30% White Overlay across the hero section */}
          <div
            className="absolute inset-0 bg-white/30 pointer-events-none z-[1]"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
          />
          {/* Legibility gradient scrim behind text for WCAG 2.2 AA contrast */}
          <div
            className="absolute inset-0 bg-white/40 sm:bg-transparent sm:bg-gradient-to-r sm:from-white/80 sm:via-white/40 sm:to-transparent pointer-events-none z-[1]"
          />
        </div>

        {/* Content Container (2000px Max-Width aligned with Header) */}
        <div className="relative z-10 w-full max-w-[2000px] mx-auto px-6 sm:px-10 lg:px-16 pt-28 sm:pt-32 lg:pt-28 pb-10 sm:pb-12">
          <div className="w-full max-w-xl lg:max-w-[620px] xl:max-w-[660px]">
            {/* Tag / Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE6DF] bg-white/95 backdrop-blur-sm px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red shadow-sm mb-3.5 sm:mb-4 w-fit">
              Independent pharmacy in West Ashley
            </div>

            {/* Headline with UX-balanced scale */}
            <h1 className="font-sans text-[34px] sm:text-[44px] lg:text-[48px] xl:text-[54px] font-bold tracking-tight text-[#1A1715] leading-[1.12] mb-3.5 sm:mb-4">
              Your prescriptions, <br className="hidden sm:inline" />
              <span className="text-seed-red font-normal italic font-serif">looked after by a pharmacist</span> <br className="hidden sm:inline" />
              who answers the phone.
              Your neighborhood pharmacy, <br className="hidden sm:inline" />
              <span className="text-seed-red font-normal italic font-serif">built around your care.</span>
            </h1>

            {/* Subhead with optimal reading line-length */}
            <p className="font-sans text-[15px] sm:text-[16px] lg:text-[17px] text-[#333333] leading-relaxed mb-6 sm:mb-7 font-normal">
              Airo is an independent pharmacy in West Ashley. We sort out insurance problems, line up your refills, deliver to your door and make custom medicines in our own lab.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
              <a href={tokens.brand.phoneHref} className="inline-flex">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto whitespace-nowrap gap-2.5 text-[14px] sm:text-[15px] font-semibold rounded-full px-7 py-3.5 shadow-md bg-seed-red text-white hover:bg-seed-red-dark group border border-seed-red"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call to switch: (843) 640-3036</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Button>
              </a>

              <Link href="/how-it-works" className="inline-flex">
                <Button
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto whitespace-nowrap gap-2 text-[14px] sm:text-[15px] font-semibold rounded-full px-6 py-3.5 bg-white/95 text-[#1A1715] hover:text-seed-red hover:bg-white hover:border-seed-red active:bg-[#FAF7F2] border-[#EAE6DF] shadow-sm"
                >
                  <span>See how switching works</span>
                  <ArrowUpRight className="h-4 w-4 text-seed-red" aria-hidden="true" />
                </Button>
              </Link>
            </div>

            {/* Reassurance Badges */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-[12px] sm:text-[13px] text-[#3A3530] font-medium">
              <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full border border-[#EAE6DF] shadow-sm">
                <CheckCircle2 className="h-3.5 w-3.5 text-seed-red shrink-0" aria-hidden="true" />
                A pharmacist answers
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full border border-[#EAE6DF] shadow-sm">
                <CheckCircle2 className="h-3.5 w-3.5 text-seed-red shrink-0" aria-hidden="true" />
                Switch in one call
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full border border-[#EAE6DF] shadow-sm">
                <CheckCircle2 className="h-3.5 w-3.5 text-seed-red shrink-0" aria-hidden="true" />
                Open through lunch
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
            <div className="py-4 md:py-2 md:px-6 flex flex-col items-center justify-center">
              <p className="text-[20px] sm:text-[22px] xl:text-[25px] font-bold text-[#1A1715] tracking-tight leading-snug font-sans">
                Licensed in South Carolina
              </p>
              <p className="text-[14px] font-semibold text-seed-red mt-1.5">Pharmacy permit PY.24529PY</p>
              <p className="text-[12px] text-[#7A7570] mt-0.5">South Carolina Board of Pharmacy Regulated</p>
            </div>

            <div className="py-4 md:py-2 md:px-6 flex flex-col items-center justify-center">
              <p className="text-[20px] sm:text-[22px] xl:text-[25px] font-bold text-[#1A1715] tracking-tight leading-snug font-sans">
                Custom medicines in 24–48 hours
              </p>
              <p className="text-[14px] font-semibold text-seed-red mt-1.5">Made in our West Ashley lab</p>
              <p className="text-[12px] text-[#7A7570] mt-0.5">Prepared on doctor&apos;s prescription</p>
            </div>

            <div className="py-4 md:py-2 md:px-6 flex flex-col items-center justify-center">
              <p className="text-[20px] sm:text-[22px] xl:text-[25px] font-bold text-[#1A1715] tracking-tight leading-snug font-sans">
                Free local delivery
              </p>
              <p className="text-[14px] font-semibold text-seed-red mt-1.5">On eligible prescriptions in [delivery area]</p>
              <p className="text-[12px] text-[#7A7570] mt-0.5">Direct to your door in Charleston</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. WHAT WE DO (4 Cards Grid)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-white border-b border-[#EAE6DF]" id="what-we-do">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] mb-3">
                Services
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#1A1715] leading-tight">
                What we do
              </h2>
              <p className="mt-2 text-[16px] text-[#5A5550] max-w-xl">
                Personal pharmacy care, direct insurance help, and custom medicines made in our West Ashley lab.
              </p>
            </div>

            <Link href="/how-it-works#services" className="mt-4 sm:mt-0 inline-flex items-center gap-1 text-[14px] font-semibold text-seed-red hover:underline">
              <span>See all services and prices</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Insurance and prior authorization help */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Insurance and prior authorization help
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  Insurance won&apos;t cover it yet? We file the prior authorization with your doctor through CoverMyMeds and follow up until there&apos;s an answer.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] flex items-center justify-between text-[12px] font-bold text-seed-red">
                <span>Free</span>
                <span className="text-[#6A645E] font-medium">We call you back</span>
              </div>
            </div>

            {/* Card 2: Refill sync and delivery */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Refill sync and delivery
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  All your regular medicines on one refill date each month, packed by morning, noon and evening if you want, delivered to your door.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] flex items-center justify-between text-[12px] font-bold text-seed-red">
                <span>One trip a month</span>
                <span className="text-[#6A645E] font-medium">Blister packs</span>
              </div>
            </div>

            {/* Card 3: Custom-made medicines */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Custom-made medicines
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  Hormone therapy creams, dye-free capsules, flavored children&apos;s liquids, skin preparations and medicines for pets, made to your doctor&apos;s prescription.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] flex items-center justify-between text-[12px] font-bold text-seed-red">
                <span>24–48 hours</span>
                <span className="text-[#6A645E] font-medium">Priced before we start</span>
              </div>
            </div>

            {/* Card 4: Blood pressure and A1C checks */}
            <div className="rounded-[24px] bg-[#FAF7F2] p-7 border border-[#EAE6DF] flex flex-col justify-between hover:border-seed-red/40 transition-all shadow-2xs">
              <div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-5 shadow-2xs">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[19px] font-bold text-[#1A1715] mb-2">
                  Blood pressure and A1C checks
                </h3>
                <p className="text-[13px] text-[#5A5550] leading-relaxed mb-4">
                  Walk in for a blood pressure or blood sugar (A1C) check and talk the result through with a pharmacist.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EAE6DF] flex items-center justify-between text-[12px] font-bold text-seed-red">
                <span>No appointment</span>
                <span className="text-[#6A645E] font-medium">About 10 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. COMMON PROBLEMS WE SOLVE ("If your pharmacy keeps letting you down, start here.")
          ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs mb-4">
              Common Problems We Solve
            </div>
            <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#1A1715] leading-tight">
              If your pharmacy keeps letting you down, start here.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Items 1 & 2 */}
            <div className="lg:col-span-6 rounded-[32px] bg-[#EBE4D8] p-8 sm:p-12 border border-[#DFD7CA] flex flex-col justify-between min-h-[320px]">
              <div className="space-y-8">
                <div>
                  <p className="font-sans text-[18px] sm:text-[20px] font-bold text-[#1A1715]">
                    &ldquo;My insurance needs a prior authorization.&rdquo;
                  </p>
                  <p className="text-[15px] sm:text-[16px] text-[#4A4540] mt-2 leading-relaxed">
                    We file it with your doctor and call you with the answer.
                  </p>
                </div>

                <div>
                  <p className="font-sans text-[18px] sm:text-[20px] font-bold text-[#1A1715]">
                    &ldquo;It&apos;s out of stock. Again.&rdquo;
                  </p>
                  <p className="text-[15px] sm:text-[16px] text-[#4A4540] mt-2 leading-relaxed">
                    We find it or ask your doctor about an equivalent. You hear from us within [1 business day].
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#DFD7CA] text-[13px] text-[#6A645E] font-medium">
                Airo Pharmacy • West Ashley, Charleston SC
              </div>
            </div>

            {/* Right: Items 3 & 4 */}
            <div className="lg:col-span-6 rounded-[32px] bg-white p-8 sm:p-12 border border-[#EAE6DF] flex flex-col justify-between min-h-[320px] shadow-2xs">
              <div className="space-y-8">
                <div>
                  <p className="font-sans text-[18px] sm:text-[20px] font-bold text-[#1A1715]">
                    &ldquo;I&apos;m at the pharmacy four times a month.&rdquo;
                  </p>
                  <p className="text-[15px] sm:text-[16px] text-[#5A5550] mt-2 leading-relaxed">
                    We put every refill on one date.
                  </p>
                </div>

                <div>
                  <p className="font-sans text-[18px] sm:text-[20px] font-bold text-[#1A1715]">
                    &ldquo;The standard pill doesn&apos;t work for me or my child.&rdquo;
                  </p>
                  <p className="text-[15px] sm:text-[16px] text-[#5A5550] mt-2 leading-relaxed">
                    We make it the way you need it.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#EAE6DF]">
                <a href={tokens.brand.phoneHref} className="inline-flex items-center gap-2 text-[14px] font-bold text-seed-red hover:underline">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call a pharmacist: (843) 640-3036</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. THREE-STEP PROCESS CARDS ("How to switch to Airo")
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="how-to-switch">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Simple &amp; Personal
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              How to switch to Airo
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              You don&apos;t need to call your old pharmacy or your doctor. We do it.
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
                  Call us
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed mb-6 font-sans">
                  Give us your name, date of birth and the pharmacy you use now. It takes about two minutes. Doctors can e-prescribe to us through Surescripts.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 border border-[#E8E2D8]">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">About 2 minutes</p>
                <p className="text-[13px] font-semibold text-[#1A1715] mt-0.5">Surescripts: Airo Pharmacy</p>
                <p className="text-[11px] text-[#7A7570]">Doctors can e-prescribe or fax (843) 459-7766</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
              <div>
                <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red font-bold text-[14px] shadow-2xs mb-6">
                  02
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  We move everything
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed mb-6 font-sans">
                  We contact your old pharmacy, transfer your prescriptions and check your insurance.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 border border-[#E8E2D8]">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">Usually same day</p>
                <p className="text-[13px] font-semibold text-[#1A1715] mt-0.5">Full transfer handled</p>
                <p className="text-[11px] text-[#7A7570]">We contact your pharmacy and insurance</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
              <div>
                <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red font-bold text-[14px] shadow-2xs mb-6">
                  03
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  Pick up or get it delivered
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed mb-6 font-sans">
                  We call when it&apos;s ready and tell you the price. Collect it at Suite 215 or we bring it to you.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 border border-[#E8E2D8]">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">Price told up front</p>
                <p className="text-[13px] font-semibold text-[#1A1715] mt-0.5">Free local delivery</p>
                <p className="text-[11px] text-[#7A7570]">Or pickup at Suite 215</p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a href={tokens.brand.phoneHref}>
              <Button variant="primary" size="lg" className="rounded-full gap-2 font-semibold shadow-xs">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call to switch: (843) 640-3036</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. MEDICATION SYNCHRONIZATION ("All your medicines. One day a month. At your door.")
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-white border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Text & Lifestyle Points */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
                Medication Synchronization
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#1A1715] leading-tight">
                All your medicines. One day a month. At your door.
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#5A5550] leading-relaxed font-sans">
                We line up your regular medicines so they refill together. A pharmacist calls a few days before to check for changes, then we deliver.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[15px] text-[#1A1715] font-medium">
                    One refill date each month
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[15px] text-[#1A1715] font-medium">
                    Morning, noon and evening packs if you want them
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[15px] text-[#1A1715] font-medium">
                    Free delivery on eligible prescriptions, same-day orders by [cutoff time]
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <a href={tokens.brand.phoneHref}>
                  <Button variant="primary" size="md" className="rounded-full gap-2 font-semibold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call to set up refill sync</span>
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Visual with Floating Doctor/Pharmacist Bubble */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] w-full rounded-[32px] overflow-hidden border border-[#EAE6DF] shadow-md bg-[#FAF7F2]">
                <Image
                  src="/images/airo-pharmacy-interior-counter.jpg"
                  alt="AIRO Pharmacy consultation, pickup, and drop-off counter in Charleston, SC"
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
                        <p className="text-[13px] font-bold text-[#1A1715]">Airo Pharmacy</p>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          Refill sync
                        </span>
                      </div>
                      <p className="text-[13px] text-[#444444] mt-1 leading-snug">
                        &ldquo;All your regular medicines are lined up on one monthly date and delivered to your door in Charleston.&rdquo;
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
          7. THE COMPARISON MATRIX ("How Airo is different")
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="comparison">
        <div className="w-full max-w-[1100px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Clear Comparison
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              How Airo is different
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              See why patients across Charleston choose an independent pharmacy over a retail chain.
            </p>
          </div>

          {/* Comparison Table Container */}
          <div className="rounded-[28px] bg-white border border-[#EAE6DF] shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 border-b border-[#EAE6DF] bg-[#FAF7F2] p-5 sm:p-6 text-[14px] font-bold text-[#1A1715]">
              <div className="col-span-6 sm:col-span-6">Service</div>
              <div className="col-span-3 sm:col-span-3 text-center text-seed-red">Airo</div>
              <div className="col-span-3 sm:col-span-3 text-center text-[#7A7570]">Typical chain</div>
            </div>

            <div className="divide-y divide-[#EAE6DF]">
              {/* Row 1 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px]">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Who answers the phone
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center font-bold text-seed-red">
                  <CheckCircle2 className="h-6 w-6 text-seed-red mb-1" aria-hidden="true" />
                  <span>A pharmacist</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98] mb-1" aria-hidden="true" />
                  <span>Phone menu or voicemail</span>
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px] bg-[#FAF7F2]/40">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Lunch closing
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center font-bold text-seed-red">
                  <CheckCircle2 className="h-6 w-6 text-seed-red mb-1" aria-hidden="true" />
                  <span>Open through lunch</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98] mb-1" aria-hidden="true" />
                  <span>Often closed 1:30–2 pm</span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px]">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Prior authorization help
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center font-bold text-seed-red">
                  <CheckCircle2 className="h-6 w-6 text-seed-red mb-1" aria-hidden="true" />
                  <span>We file and follow up</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98] mb-1" aria-hidden="true" />
                  <span>Usually left to you and your doctor</span>
                </div>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px] bg-[#FAF7F2]/40">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Custom-made medicines
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center font-bold text-seed-red">
                  <CheckCircle2 className="h-6 w-6 text-seed-red mb-1" aria-hidden="true" />
                  <span>Made in our lab</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98] mb-1" aria-hidden="true" />
                  <span>Not offered</span>
                </div>
              </div>

              {/* Row 5 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px]">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Refill sync and delivery
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center font-bold text-seed-red">
                  <CheckCircle2 className="h-6 w-6 text-seed-red mb-1" aria-hidden="true" />
                  <span>One date, delivered</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98] mb-1" aria-hidden="true" />
                  <span>Varies by store</span>
                </div>
              </div>

              {/* Row 6 */}
              <div className="grid grid-cols-12 p-5 sm:p-6 items-center text-[13px] sm:text-[14px] bg-[#FAF7F2]/40">
                <div className="col-span-6 font-semibold text-[#1A1715]">
                  Price
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center font-bold text-seed-red">
                  <CheckCircle2 className="h-6 w-6 text-seed-red mb-1" aria-hidden="true" />
                  <span>Told before we fill</span>
                </div>
                <div className="col-span-3 text-center flex flex-col items-center justify-center text-[#7A7570]">
                  <XCircle className="h-6 w-6 text-[#A39E98] mb-1" aria-hidden="true" />
                  <span>Shown at pickup</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a href={tokens.brand.phoneHref}>
              <Button variant="primary" size="lg" className="rounded-full gap-2 font-semibold shadow-xs">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call to switch: (843) 640-3036</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. CARE STANDARD ("How we keep your medicines safe")
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-[#F4EFE6] text-[#1A1715] border-b border-[#E5DDCF]">
        <div className="w-full max-w-[1360px] mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-white/90 px-4 py-1.5 text-[12px] font-bold text-seed-red tracking-wider uppercase shadow-2xs mb-6">
            OUR CARE STANDARD
          </div>
          <h2 className="font-sans text-[32px] sm:text-[48px] font-bold tracking-tight text-[#1A1715] leading-tight max-w-2xl mx-auto mb-4">
            How we keep your medicines safe
          </h2>
          <p className="text-[16px] text-[#5A5550] max-w-xl mx-auto mb-16 leading-relaxed">
            Every medicine is checked by a pharmacist and delivered under strict safety rules.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="rounded-[28px] bg-white p-8 border border-[#E5DDCF] shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-11 w-11 rounded-full bg-[#F4EFE6] text-seed-red flex items-center justify-center mb-5 shadow-2xs">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  Licensed and inspected
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed">
                  Licensed by the South Carolina Board of Pharmacy, permit PY.24529PY.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F2ECE1] text-[12px] font-bold text-seed-red">
                South Carolina permit PY.24529PY
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-[#E5DDCF] shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-11 w-11 rounded-full bg-[#F4EFE6] text-seed-red flex items-center justify-center mb-5 shadow-2xs">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  Made to standard
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed">
                  Custom medicines made to USP &lt;795&gt; non-sterile compounding standards and checked by a pharmacist before they leave the lab.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F2ECE1] text-[12px] font-bold text-seed-red">
                Checked by a pharmacist
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-[#E5DDCF] shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-11 w-11 rounded-full bg-[#F4EFE6] text-seed-red flex items-center justify-center mb-5 shadow-2xs">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-[20px] font-bold text-[#1A1715] mb-2.5">
                  Delivered safely
                </h3>
                <p className="text-[14px] text-[#5A5550] leading-relaxed">
                  Tamper-evident packaging and temperature-monitored delivery.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F2ECE1] text-[12px] font-bold text-seed-red">
                Monitored delivery
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* =========================================================================
          9. LEADERSHIP & TESTIMONIALS ("The person behind the counter")
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="clinical-team">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Our Pharmacist &amp; Patients
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              The person behind the counter
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              Meet your local pharmacist and hear what patients say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Card 1: Pharmacist */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-xs shrink-0">
                    <Image
                      src="/images/pharmacist-counseling.jpg"
                      alt="Airo Pharmacy licensed pharmacist"
                      fill
                      sizes="64px"
                      loading="eager"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[18px] font-bold text-[#1A1715]">
                      [Full name], PharmD
                    </h3>
                    <p className="text-[12px] font-semibold text-seed-red">
                      South Carolina pharmacist license [number]
                    </p>
                    <p className="text-[11px] text-[#7A7570]">Pharmacist in Charge</p>
                  </div>
                </div>

                <p className="font-serif italic text-[15px] text-[#333333] leading-relaxed">
                  &ldquo;[One or two sentences in the pharmacist&apos;s own words about why they opened Airo.]&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DFD7CA] text-[12px] text-[#6A645E]">
                South Carolina Board of Pharmacy Regulated
              </div>
            </div>

            {/* Card 2: Patient Google Review */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 border border-[#E8E2D8] flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-xs shrink-0">
                    <Image
                      src="/images/pharmacist-consultant.jpg"
                      alt="Patient review of Airo Pharmacy"
                      fill
                      sizes="64px"
                      loading="eager"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[18px] font-bold text-[#1A1715]">
                      [First name]
                    </h3>
                    <p className="text-[12px] font-semibold text-seed-red">
                      [month year], Google review
                    </p>
                    <p className="text-[11px] text-[#7A7570]">Verified Patient</p>
                  </div>
                </div>

                <p className="font-serif italic text-[15px] text-[#333333] leading-relaxed">
                  &ldquo;[Paste a real Google review]&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DFD7CA] text-[12px] text-[#6A645E]">
                <a
                  href={tokens.brand.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-seed-red hover:underline"
                >
                  <span>Read all our reviews on Google</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          10. OUTCOMES & METRICS ("You'll know the price before we fill it.")
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 bg-white border-b border-[#EAE6DF]">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
              Upfront Pricing
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[46px] font-bold tracking-tight text-[#1A1715] leading-tight">
              You&apos;ll know the price before we fill it.
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              We tell you your cost up front. If a discount card or cash price is lower than your copay, we tell you that too.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Box 1: Metric slot 1 (Insurance accepted) */}
            <div className="rounded-[28px] bg-[#FAF7F2] p-8 border border-[#EAE6DF] flex flex-col justify-between shadow-2xs">
              <span className="text-[12px] font-bold uppercase tracking-wider text-seed-red">Coverage</span>
              <div className="my-6">
                <p className="text-[26px] sm:text-[30px] font-bold text-[#1A1715] tracking-tight font-sans leading-tight">
                  Insurance accepted
                </p>
                <p className="text-[14px] text-[#5A5550] mt-3 font-medium leading-relaxed">
                  Commercial plans, Medicare Part D, SC Healthy Connections (Medicaid), HSA and FSA cards
                </p>
              </div>
              <div className="text-[12px] font-semibold text-seed-red">
                Price told up front
              </div>
            </div>

            {/* Box 2: Facility Visual */}
            <div className="relative rounded-[28px] overflow-hidden border border-[#EAE6DF] shadow-2xs min-h-[260px]">
              <Image
                src="/images/airo-pharmacy-storefront-entrance.jpg"
                alt="AIRO Pharmacy Suite 215 entrance at 1027 Physicians Dr, Charleston, SC"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                loading="eager"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-[11px] uppercase font-bold text-seed-red tracking-wider">Suite 215</p>
                <p className="text-[15px] font-bold text-white mt-0.5">1027 Physicians Dr</p>
                <p className="text-[12px] text-white/80 mt-1">Ground-floor access • Charleston</p>
              </div>
            </div>

            {/* Box 3: Metric slot 2 (Google Rating) */}
            <div className="rounded-[28px] bg-[#FAF7F2] p-8 border border-[#EAE6DF] flex flex-col justify-between shadow-2xs">
              <span className="text-[12px] font-bold uppercase tracking-wider text-seed-red">Patient Reviews</span>
              <div className="my-6">
                <p className="text-[44px] sm:text-[52px] font-bold text-[#1A1715] tracking-tight font-sans">
                  [4.9] on Google
                </p>
                <p className="text-[14px] text-[#5A5550] mt-2 font-medium leading-relaxed">
                  From [number] patient reviews
                </p>
              </div>
              <div className="text-[12px] font-semibold text-seed-red">
                West Ashley, Charleston
              </div>
            </div>

            {/* Box 4: Direct Phone Care */}
            <div className="rounded-[28px] bg-[#F2ECE4] p-8 text-[#1A1715] border border-[#E8E2D8] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
              <span className="text-[12px] font-bold uppercase tracking-wider text-seed-red">Privacy</span>
              <div className="my-6">
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-seed-red mb-3 shadow-2xs">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-[20px] font-bold text-[#1A1715]">Direct phone care</p>
                <p className="text-[13px] text-[#5A5550] mt-1 leading-relaxed">
                  We protect your privacy by handling your prescriptions directly over the phone with your pharmacist.
                </p>
              </div>
              <div className="text-[12px] font-semibold text-seed-red">
                Your privacy is protected
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          11. FAQ ACCORDION
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-[#EAE6DF]" id="faqs">
        <div className="w-full max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-2xs">
              Questions &amp; Answers
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#1A1715]">
              Frequently asked questions.
            </h2>
            <p className="mt-3 text-[16px] text-[#5A5550]">
              Everything you need to know about switching, pricing, and refills.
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
              <span>Have another question? Call (843) 640-3036</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          12. FINAL CTA ("Ready to switch? It takes one phone call.")
          ========================================================================= */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="relative overflow-hidden rounded-[36px] bg-[#1A1715] text-white min-h-[440px] flex items-center justify-center p-6 sm:p-12 lg:p-16">
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/airo-pharmacy-storefront-landscape.jpg"
                alt="AIRO Pharmacy facility and storefront at 1027 Physicians Dr, Suite 215, Charleston, SC"
                fill
                priority
                className="object-cover object-center filter brightness-[0.42] contrast-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/60" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="rounded-[28px] bg-black/45 backdrop-blur-2xl border border-white/25 p-8 sm:p-12 shadow-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-white mb-6">
                  Switch to Airo
                </div>
                <h2 className="font-sans text-[30px] sm:text-[44px] font-bold tracking-tight text-white leading-tight mb-4">
                  Ready to switch? <br />
                  <span className="italic font-normal font-serif">It takes one phone call.</span>
                </h2>
                <p className="text-[15px] sm:text-[16px] text-white/80 leading-relaxed font-sans mb-8">
                  Tell us your name and your current pharmacy. We move every prescription for you.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href={tokens.brand.phoneHref} className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full sm:w-auto gap-2.5 text-[15px] font-semibold rounded-full px-8 py-3.5 shadow-lg bg-seed-red text-white hover:bg-seed-red-dark"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call (843) 640-3036</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </a>
                  <a
                    href={tokens.brand.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto gap-2 text-[15px] font-semibold rounded-full px-8 py-3.5 bg-white/10 text-white border-white/30 hover:bg-white/20"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>Get directions</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
