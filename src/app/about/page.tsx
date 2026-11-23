import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MapPin,
  Mail,
  Heart,
  Shield,
  Award,
  Users,
  Car,
  Building2,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `About Us & West Ashley Location | ${tokens.brand.name}`,
  description:
    'Learn about AIRO Pharmacy in Charleston, SC: our independent apothecary philosophy, 100% licensed SC pharmacists, USP <795> lab, West Ashley location, hours, and direct contact.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col bg-white">
      {/* 1. Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-6">
            {"// OUR COMMUNITY ROOTS"}
          </div>
          <h1 className="font-sans text-[36px] sm:text-[52px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Independent Care, <br className="hidden sm:inline" />
            <span className="text-seed-red">Rooted in Charleston.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed font-sans">
            AIRO Pharmacy was created to bring high-touch, individualized clinical care back to community pharmacy practice in Charleston and the Lowcountry.
          </p>

          {/* Quick Anchor Jump Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[13px] font-semibold">
            <a
              href="#philosophy"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              Our Philosophy
            </a>
            <a
              href="#team-lab"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              Practice Standards & Lab
            </a>
            <a
              href="#location-hours"
              className="rounded-full bg-white px-4 py-2 text-[#444444] border border-[#EAE6DF] hover:border-seed-red hover:text-seed-red transition-all shadow-2xs"
            >
              Location, Hours & Contact
            </a>
          </div>
        </div>
      </section>

      {/* 2. Philosophy & Story */}
      <section id="philosophy" className="scroll-mt-24 border-b border-[#EAE6DF] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Story Text */}
            <div className="md:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
                The Independent Difference
              </div>
              <h2 className="font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#222222] leading-tight">
                Why Independent Pharmacy <span className="text-seed-red">Matters for You.</span>
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#555555] leading-relaxed font-sans">
                In an era dominated by corporate retail chains and faceless mail-order conglomerates, patients frequently find themselves treated as prescription barcodes rather than people. Long lines, understaffed counters, and automated phone loops make getting essential medications stressful.
              </p>
              <p className="text-[16px] sm:text-[18px] text-[#555555] leading-relaxed font-sans">
                At AIRO Pharmacy, we believe healthcare is inherently personal. We take the time to know your clinical history, coordinate directly with your Charleston physicians, and ensure your medications fit your daily life and budget.
              </p>

              <div className="rounded-[24px] border border-[#EAE6DF] bg-[#F8F6F2] p-6 shadow-2xs">
                <p className="text-[12px] font-bold uppercase tracking-wider text-seed-red font-sans">
                  Our Founding Standard
                </p>
                <p className="mt-2 text-[18px] sm:text-[20px] font-bold text-[#222222] font-sans">
                  &ldquo;{tokens.brand.tagline}&rdquo;
                </p>
                <p className="mt-2 text-[13px] text-[#7C7C7C]">
                  Every clinical interaction is guided by this principle — whether answering a simple medication question or compounding a specialized therapy.
                </p>
              </div>
            </div>

            {/* Visual Photo Card */}
            <div className="md:col-span-5">
              <div className="relative overflow-hidden rounded-[32px] border border-[#EAE6DF] bg-[#F8F6F2] shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/pharmacist-counseling.jpg"
                    alt="Licensed clinical pharmacist conducting a personalized consultation at AIRO Pharmacy in Charleston"
                    width={600}
                    height={450}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 bg-white border-t border-[#EAE6DF]">
                  <div className="flex items-center gap-2 font-bold text-[#222222] text-[15px]">
                    <ShieldCheck className="h-5 w-5 text-seed-red" aria-hidden="true" />
                    <span>Direct Pharmacist Consultation</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#7C7C7C] leading-relaxed">
                    Speak directly with your licensed South Carolina pharmacist at every visit or phone call — no automated barriers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Practice Standards & Laboratory */}
      <section id="team-lab" className="scroll-mt-24 border-b border-[#EAE6DF] bg-[#F8F6F2] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF] shadow-xs">
              Quality & Accreditation
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#222222]">
              Our Clinical Practice Standards.
            </h2>
            <p className="mt-3 text-[16px] text-[#555555]">
              Every formulation, medication review, and dispensing procedure adheres to rigorous pharmaceutical safety protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-[24px] p-8 border border-[#EAE6DF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-full bg-[#F8F6F2] flex items-center justify-center text-seed-red mb-6">
                  <Shield className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-[20px] font-bold text-[#222222] mb-3 font-sans">
                  USP &lt;795&gt; Lab Rigor
                </h3>
                <p className="text-[14px] text-[#555555] leading-relaxed font-sans">
                  Our cleanroom-standard non-sterile laboratory complies with USP &lt;795&gt; guidelines. We use calibrated analytical balances, high-precision blending equipment, and comprehensive lot logging for every compounded batch.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#EAE6DF] text-[13px] font-semibold text-seed-red">
                SC Board of Pharmacy Regulated
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-8 border border-[#EAE6DF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-full bg-[#F8F6F2] flex items-center justify-center text-seed-red mb-6">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-[20px] font-bold text-[#222222] mb-3 font-sans">
                  Accessible Clinicians
                </h3>
                <p className="text-[14px] text-[#555555] leading-relaxed font-sans">
                  When you call AIRO Pharmacy, you are connected directly to a licensed pharmacist in our West Ashley consultation suite. We discuss drug interactions, dosing schedules, and medication administration with compassion.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#EAE6DF] text-[13px] font-semibold text-seed-red">
                100% Licensed SC Pharmacists
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-8 border border-[#EAE6DF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-full bg-[#F8F6F2] flex items-center justify-center text-seed-red mb-6">
                  <Heart className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-[20px] font-bold text-[#222222] mb-3 font-sans">
                  Charleston Commitment
                </h3>
                <p className="text-[14px] text-[#555555] leading-relaxed font-sans">
                  We are proud to serve families, seniors, pediatric patients, and medical practices throughout West Ashley, downtown Charleston, James Island, and the greater Lowcountry region with doorstep delivery.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#EAE6DF] text-[13px] font-semibold text-seed-red">
                Locally Owned & Operated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Complete Facility, Location & Hours Suite (Merged from /contact) */}
      <section id="location-hours" className="scroll-mt-24 border-b border-[#EAE6DF] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase text-seed-red border border-[#EAE6DF]">
              {"// VISIT OR CALL US"}
            </div>
            <h2 className="mt-4 font-sans text-[32px] sm:text-[44px] font-bold tracking-tight text-[#222222]">
              Facility Location, Hours & Direct Contact.
            </h2>
            <p className="mt-3 text-[16px] text-[#555555]">
              Conveniently located in West Ashley’s medical corridor. Visit our consultation suite in person or contact us directly by telephone.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 1: Physical Facility & Accessibility */}
            <div className="rounded-[28px] border border-[#EAE6DF] bg-[#F8F6F2] p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red shadow-xs border border-[#EAE6DF]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#222222]">Physical Location</h3>
                    <p className="text-[12px] text-[#7C7C7C]">West Ashley Medical District</p>
                  </div>
                </div>

                <div className="space-y-1 text-[15px] text-[#222222] font-semibold">
                  <p>{tokens.brand.address.street}</p>
                  <p className="text-[#555555] font-normal">{tokens.brand.address.city}, {tokens.brand.address.state} {tokens.brand.address.zip}</p>
                </div>

                <div className="mt-6 space-y-3 pt-6 border-t border-[#EAE6DF] text-[13px] text-[#555555]">
                  <div className="flex items-start gap-2.5">
                    <Car className="h-4 w-4 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Ground-level reserved patient parking in front of the building.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Building2 className="h-4 w-4 text-seed-red shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Suite 215 is fully elevator accessible and 100% ADA compliant.</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EAE6DF]">
                <a
                  href={tokens.brand.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full"
                >
                  <Button variant="primary" size="md" className="w-full rounded-full gap-2 font-semibold shadow-xs">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Card 2: Direct Telephony & Direct Lines */}
            <div className="rounded-[28px] border border-[#EAE6DF] bg-[#F8F6F2] p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red shadow-xs border border-[#EAE6DF]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#222222]">Direct Contact Lines</h3>
                    <p className="text-[12px] text-[#7C7C7C]">Speak with our Charleston team</p>
                  </div>
                </div>

                <div className="space-y-4 text-[14px]">
                  <div>
                    <p className="text-[12px] uppercase font-bold text-[#7C7C7C] tracking-wider">Patient & Transfer Line</p>
                    <a
                      href={tokens.brand.phoneHref}
                      className="text-[18px] font-bold text-seed-red hover:underline block mt-0.5"
                    >
                      {tokens.brand.phone}
                    </a>
                  </div>

                  <div>
                    <p className="text-[12px] uppercase font-bold text-[#7C7C7C] tracking-wider">Provider & Prescriber Line</p>
                    <a
                      href={tokens.brand.phoneHref}
                      className="text-[16px] font-bold text-[#222222] hover:text-seed-red block mt-0.5"
                    >
                      (843) 640-3036
                    </a>
                  </div>

                  <div>
                    <p className="text-[12px] uppercase font-bold text-[#7C7C7C] tracking-wider">Clinical Inquiries Email</p>
                    <a
                      href={`mailto:${tokens.brand.email}`}
                      className="text-[14px] font-medium text-[#444444] hover:text-seed-red block mt-0.5"
                    >
                      {tokens.brand.email}
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#EAE6DF] text-[12px] text-[#7C7C7C] leading-relaxed">
                  Notice: To protect patient confidentiality under HIPAA Safe Harbor, we do not transmit PHI or prescription orders over unauthenticated email.
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EAE6DF]">
                <a href={tokens.brand.phoneHref} className="inline-block w-full">
                  <Button variant="outline" size="md" className="w-full rounded-full gap-2 font-semibold">
                    <Phone className="h-4 w-4 text-seed-red" aria-hidden="true" />
                    <span>Call Staff Directly</span>
                  </Button>
                </a>
              </div>
            </div>

            {/* Card 3: Hours of Operation */}
            <div className="rounded-[28px] border border-[#EAE6DF] bg-[#F8F6F2] p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-seed-red shadow-xs border border-[#EAE6DF]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#222222]">Hours of Operation</h3>
                    <p className="text-[12px] text-[#7C7C7C]">Eastern Time Zone</p>
                  </div>
                </div>

                <div className="space-y-3 text-[14px]">
                  <div className="flex justify-between items-center py-2 border-b border-[#EAE6DF]">
                    <span className="font-medium text-[#444444]">Monday – Friday</span>
                    <span className="font-bold text-[#222222]">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#EAE6DF]">
                    <span className="font-medium text-[#444444]">Saturday</span>
                    <span className="font-bold text-[#222222]">9:00 AM – 3:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-[#444444]">Sunday</span>
                    <span className="font-bold text-seed-red">Closed</span>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-white p-4 border border-[#EAE6DF] text-[12px] text-[#555555] leading-relaxed">
                  <strong className="text-[#222222]">Medical Emergencies:</strong> If you are experiencing a life-threatening medical event, dial <strong>911</strong> immediately.
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EAE6DF] text-center">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-seed-red hover:underline"
                >
                  <span>Learn How AIRO Care Works</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Charleston Community Visual Banner */}
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="relative overflow-hidden rounded-[32px] border border-[#EAE6DF] bg-[#F8F6F2] shadow-sm">
            <div className="aspect-[21/9] w-full overflow-hidden">
              <Image
                src="/images/charleston-roots.jpg"
                alt="Charleston Lowcountry architecture representing AIRO Pharmacy local community roots"
                width={1240}
                height={530}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 bg-white flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE6DF]">
              <div>
                <p className="text-[17px] font-bold text-[#222222]">
                  Charleston, South Carolina
                </p>
                <p className="text-[13px] text-[#7C7C7C] mt-0.5">
                  1027 Physicians Dr, Suite 215 • West Ashley Medical District
                </p>
              </div>
              <a href={tokens.brand.address.mapsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-2 rounded-full font-semibold">
                  <MapPin className="h-3.5 w-3.5 text-seed-red" aria-hidden="true" />
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pre-Footer Billboard CTA */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1360px]">
          <div className="relative overflow-hidden rounded-[36px] bg-[#1A1A1A] text-white min-h-[460px] flex items-center justify-center p-6 sm:p-12 lg:p-16">
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/charleston-roots.jpg"
                alt="Charleston Lowcountry scenery"
                fill
                priority
                className="object-cover object-center filter brightness-[0.45] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="rounded-[28px] bg-black/40 backdrop-blur-2xl border border-white/25 p-8 sm:p-12 shadow-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-white mb-6">
                  Independent Care in Charleston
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
                  <Link href="/how-it-works" className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto gap-2 text-[15px] font-semibold rounded-full px-8 py-3.5 bg-white/10 text-white border-white/30 hover:bg-white/20"
                    >
                      <span>Explore How It Works</span>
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
