import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Truck, MapPin, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `Local Prescription Delivery | ${tokens.brand.name}`,
  description:
    'Reliable prescription delivery service in Charleston, SC. Learn how AIRO Pharmacy delivers maintenance medications directly to your home or office.',
};

export default function DeliveryPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-seed-16">
            Charleston Community Delivery
          </div>
          <h1 className="font-sans text-[36px] sm:text-[48px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Prescription Delivery, <span className="text-seed-red">Right to Your Door.</span>
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed">
            Stay on track with your maintenance medications without leaving home. We offer professional, scheduled local delivery across Charleston.
          </p>

          {/* Delivery Care Showcase Photo */}
          <div className="relative mx-auto mt-seed-32 max-w-4xl overflow-hidden rounded-[24px] sm:rounded-[32px] border border-[#EAE6DF] bg-[#F8F6F2] shadow-sm">
            <Image
              src="/images/airo-pharmacy-storefront-landscape.jpg"
              alt="AIRO Pharmacy facility and storefront in Charleston, SC"
              width={1200}
              height={550}
              priority
              className="w-full object-cover aspect-[21/9]"
            />
            <div className="absolute bottom-seed-12 left-seed-12 rounded-[14px] bg-white px-seed-16 py-seed-8 text-[12px] font-semibold text-seed-red border border-[#EAE6DF] shadow-xs">
              Care-Packaged Delivery • Greater Charleston Area
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-4xl space-y-seed-48">
          {/* Key Features */}
          <div className="grid grid-cols-1 gap-seed-24 md:grid-cols-3">
            <Card>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-seed-16 text-[18px] font-semibold text-[#222222] tracking-tight">
                Local Couriers
              </h2>
              <p className="mt-seed-8 text-[14px] text-[#555555] leading-relaxed">
                Delivered safely and discreetly by trusted local couriers directly to your residence or workplace.
              </p>
            </Card>

            <Card>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-seed-16 text-[18px] font-semibold text-[#222222] tracking-tight">
                Coordinated Schedules
              </h2>
              <p className="mt-seed-8 text-[14px] text-[#555555] leading-relaxed">
                Synchronized with your monthly refill schedule so all your maintenance medications arrive together.
              </p>
            </Card>

            <Card>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-seed-16 text-[18px] font-semibold text-[#222222] tracking-tight">
                Lowcountry Coverage
              </h2>
              <p className="mt-seed-8 text-[14px] text-[#555555] leading-relaxed">
                Serving West Ashley, peninsular Charleston, James Island, and surrounding local neighborhoods.
              </p>
            </Card>
          </div>

          {/* Delivery Policy Details */}
          <div className="rounded-2xl border border-[#EAE6DF] bg-[#F8F6F2] p-seed-32 shadow-sm">
            <h2 className="font-primary text-[22px] font-semibold text-[#222222] tracking-tight">
              Delivery Guidelines & Availability
            </h2>
            <div className="mt-seed-16 space-y-seed-8 text-[14px] text-[#222222]">
              <div className="flex items-start gap-seed-8">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-seed-red mt-0.5" aria-hidden="true" />
                <span>Available for chronic maintenance medications, compounding orders, and coordinated refills.</span>
              </div>
              <div className="flex items-start gap-seed-8">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-seed-red mt-0.5" aria-hidden="true" />
                <span>Recipient signature or confirmed delivery protocol may be required depending on state regulations.</span>
              </div>
              <div className="flex items-start gap-seed-8">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-seed-red mt-0.5" aria-hidden="true" />
                <span>Controlled substances (Schedule II) are subject to strict legal and in-person verification rules.</span>
              </div>
            </div>

            <div className="mt-seed-24 pt-seed-16 border-t border-[#EAE6DF] flex flex-wrap items-center justify-between gap-seed-16">
              <p className="text-[15px] font-medium text-[#222222]">
                Want to confirm delivery to your specific ZIP code?
              </p>
              <a href={tokens.brand.phoneHref}>
                <Button variant="primary" size="lg" className="gap-seed-8 rounded-full shadow-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call (843) 640-3036</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
