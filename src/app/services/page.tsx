import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Sparkles,
  PhoneCall,
  Truck,
  CalendarCheck,
  Stethoscope,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `Pharmacy Services | ${tokens.brand.name}`,
  description:
    'Explore comprehensive pharmacy services at AIRO Pharmacy in Charleston, SC: custom compounding, easy prescription transfers, local delivery, and compliance packaging.',
};

const SERVICES = [
  {
    title: 'Custom Compounding',
    href: '/services/compounding',
    icon: Sparkles,
    description:
      'Personalized medications formulated to exact strengths, allergen-free capsules, flavored pediatric liquids, and veterinary compounds.',
    cta: 'Learn About Compounding',
  },
  {
    title: 'Prescription Transfers',
    href: '/services/transfer',
    icon: PhoneCall,
    description:
      'Effortless transfers from any retail or mail-order pharmacy. Call our team with your information and our pharmacists handle the rest directly.',
    cta: 'How Transfers Work',
  },
  {
    title: 'Local Charleston Delivery',
    href: '/services/delivery',
    icon: Truck,
    description:
      'Reliable, convenient local courier delivery across the greater Charleston area for your recurring maintenance prescriptions.',
    cta: 'Delivery Details',
  },
  {
    title: 'Medication Synchronization & Packaging',
    href: '/services/medication-sync',
    icon: CalendarCheck,
    description:
      'Align all of your monthly refills to a single pick-up or delivery date each month, with customized multi-dose blister packaging available.',
    cta: 'Explore Med Sync',
  },
  {
    title: 'Wellness & Health Consultations',
    href: '/services/screenings',
    icon: Stethoscope,
    description:
      'One-on-one consultations, blood pressure checks, comprehensive medication therapy reviews, and personalized health guidance.',
    cta: 'Consultation Info',
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-seed-16">
            Comprehensive Community Pharmacy
          </div>
          <h1 className="font-sans text-[36px] sm:text-[48px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Our Healthcare <span className="text-seed-red">Services.</span>
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed">
            From specialized compounding to coordinated monthly refills, AIRO Pharmacy provides the clinical expertise and personal attention you deserve.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#F8F6F2] px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32 lg:py-seed-64">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-seed-24 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} className="flex flex-col justify-between">
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-seed-20 text-[20px] font-semibold text-[#222222] tracking-tight">
                      {service.title}
                    </h2>
                    <p className="mt-seed-8 text-[14px] leading-relaxed text-[#555555]">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-seed-24 pt-seed-16 border-t border-[#EAE6DF]">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-seed-6 text-[14px] font-semibold text-seed-red hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Non-PHI Reassurance Box */}
          <div className="mt-seed-48 rounded-2xl border border-[#EAE6DF] bg-white p-seed-24 sm:p-seed-28 shadow-sm">
            <div className="flex items-start gap-seed-12">
              <ShieldAlert className="h-5 w-5 shrink-0 text-seed-red mt-0.5" aria-hidden="true" />
              <div className="text-[13px] text-[#555555]">
                <p className="font-semibold text-[#222222]">
                  Medical Privacy Standard:
                </p>
                <p className="mt-seed-2">
                  All clinical consultations, medication histories, and prescription transfers are conducted directly with our licensed pharmacists over the phone or in person. This public website does not store or process patient health information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
