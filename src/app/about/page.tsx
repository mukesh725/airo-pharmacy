import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Heart, Shield, Award, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `About Us | ${tokens.brand.name}`,
  description:
    'Learn about AIRO Pharmacy, an independent community pharmacy in Charleston, SC dedicated to personal pharmacist access, custom compounding, and transparent care.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-seed-16">
            Our Story & Values
          </div>
          <h1 className="font-sans text-[36px] sm:text-[48px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Independent Care, <span className="text-seed-red">Rooted in Charleston.</span>
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed">
            AIRO Pharmacy was created to bring high-touch, individualized care back to community pharmacy practice.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-5xl space-y-seed-48">
          {/* Mission & Story */}
          <div className="grid grid-cols-1 items-center gap-seed-32 md:grid-cols-2">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-widest text-seed-red">
                Our Philosophy
              </span>
              <h2 className="mt-2 font-primary text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#222222]">
                Why Independent Care Matters
              </h2>
              <p className="mt-seed-12 text-[15px] leading-relaxed text-[#555555]">
                In an era dominated by large retail chains and remote mail-order conglomerates, patients frequently find themselves treated as prescription numbers rather than people.
              </p>
              <p className="mt-seed-12 text-[15px] leading-relaxed text-[#555555]">
                At AIRO Pharmacy, we believe that healthcare is inherently personal. We take the time to know your health history, coordinate directly with your Charleston physicians, and ensure your medications fit your daily life and budget.
              </p>

              <div className="mt-seed-24 rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] p-seed-24 shadow-xs">
                <p className="font-primary text-[13px] font-semibold uppercase tracking-wider text-seed-red">
                  Our Core Standard
                </p>
                <p className="mt-seed-4 text-[15px] italic font-medium text-[#222222]">
                  &ldquo;{tokens.brand.tagline}&rdquo;
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/airo-pharmacy-interior-counter.jpg"
                  alt="AIRO Pharmacy consultation and dispensing counter in Charleston, SC"
                  width={600}
                  height={450}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-seed-20 bg-white">
                <p className="text-[14px] font-semibold text-[#222222]">
                  Direct Pharmacist Consultation
                </p>
                <p className="mt-seed-2 text-[12px] text-[#7C7C7C]">
                  One-on-one time with your pharmacist every visit.
                </p>
              </div>
            </div>
          </div>

          {/* Pillars of Care */}
          <div>
            <h2 className="text-center font-primary text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#222222]">
              Our Practice Standards
            </h2>
            <div className="mt-seed-32 grid grid-cols-1 gap-seed-24 md:grid-cols-3">
              <Card>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-seed-16 text-[18px] font-semibold text-[#222222] tracking-tight">
                  Clinical Rigor
                </h3>
                <p className="mt-seed-8 text-[14px] text-[#555555] leading-relaxed">
                  Practicing under strict South Carolina Board of Pharmacy standards and USP compounding guidelines for patient safety.
                </p>
              </Card>

              <Card>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-seed-16 text-[18px] font-semibold text-[#222222] tracking-tight">
                  Accessible Pharmacists
                </h3>
                <p className="mt-seed-8 text-[14px] text-[#555555] leading-relaxed">
                  Direct telephone and in-person consultations without call centers or automated delays.
                </p>
              </Card>

              <Card>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                  <Heart className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-seed-16 text-[18px] font-semibold text-[#222222] tracking-tight">
                  Charleston Dedication
                </h3>
                <p className="mt-seed-8 text-[14px] text-[#555555] leading-relaxed">
                  Proudly serving West Ashley, downtown Charleston, James Island, and neighboring communities.
                </p>
              </Card>
            </div>
          </div>

          {/* Charleston Community Visual */}
          <div className="relative overflow-hidden rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] shadow-sm">
            <div className="aspect-[21/9] w-full overflow-hidden">
              <Image
                src="/images/airo-pharmacy-storefront-landscape.jpg"
                alt="AIRO Pharmacy storefront and covered entrance at 1027 Physicians Dr, Suite 215, Charleston, SC"
                width={1200}
                height={514}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-seed-24 bg-white flex flex-wrap items-center justify-between gap-seed-12">
              <div>
                <p className="text-[15px] font-semibold text-[#222222]">
                  Charleston, South Carolina
                </p>
                <p className="text-[13px] text-[#7C7C7C]">
                  1027 Physicians Dr, Suite 215 • West Ashley Medical District
                </p>
              </div>
              <a href={tokens.brand.address.mapsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-seed-6 rounded-full">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Map</span>
                </Button>
              </a>
            </div>
          </div>

          {/* Location & CTA */}
          <div className="rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] p-seed-32 sm:p-seed-40 text-center shadow-sm">
            <h2 className="font-primary text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#222222]">
              Ready to Experience Individualized Pharmacy Care?
            </h2>
            <p className="mx-auto mt-seed-8 max-w-xl text-[15px] text-[#555555]">
              Visit us at our Charleston facility or call our clinical team to discuss your medications.
            </p>
            <div className="mt-seed-24 flex flex-wrap justify-center gap-seed-16">
              <a href={tokens.brand.phoneHref}>
                <Button variant="primary" size="lg" className="gap-seed-8 rounded-full shadow-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {tokens.brand.phone}</span>
                </Button>
              </a>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="gap-seed-8 rounded-full">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Find Our Location</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
