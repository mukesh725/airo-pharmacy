import React from 'react';
import type { Metadata } from 'next';
import { Phone, MapPin, Mail, Clock, ShieldCheck, Car, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tokens } from '@/lib/tokens';

export const metadata: Metadata = {
  title: `Contact, Location & Operating Hours | ${tokens.brand.name}`,
  description:
    'Find AIRO Pharmacy in Charleston, SC. Address: 1027 Physicians Dr, Suite 215. Phone: (843) 640-3036. Hours, directions, and direct communication.',
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-[#EAE6DF] bg-[#F8F6F2] px-seed-16 py-seed-48 sm:px-seed-24 sm:py-seed-64">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-semibold tracking-wide text-seed-red shadow-xs mb-seed-16">
            Charleston Facility
          </div>
          <h1 className="font-sans text-[36px] sm:text-[48px] font-bold tracking-tight text-[#222222] leading-[1.15]">
            Location, Hours & <span className="text-seed-red">Direct Contact.</span>
          </h1>
          <p className="mx-auto mt-seed-16 max-w-2xl text-[17px] sm:text-[19px] text-[#555555] leading-relaxed">
            We are conveniently located in West Ashley’s medical corridor. Visit our team in person or call us directly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-seed-16 py-seed-48 sm:px-seed-24 lg:px-seed-32">
        <div className="mx-auto max-w-5xl space-y-seed-48">
          <div className="grid grid-cols-1 gap-seed-32 lg:grid-cols-2">
            {/* Contact Details */}
            <div className="space-y-seed-24">
              <Card>
                <div className="flex items-center gap-seed-12">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-[20px] font-semibold text-[#222222] tracking-tight">
                      Facility Location
                    </h2>
                    <p className="text-[13px] text-[#7C7C7C]">
                      West Ashley Medical Corridor
                    </p>
                  </div>
                </div>

                <div className="mt-seed-20 text-[15px] text-[#222222]">
                  <p className="font-semibold">{tokens.brand.address.street}</p>
                  <p className="text-[#555555]">{tokens.brand.address.city}, {tokens.brand.address.state} {tokens.brand.address.zip}</p>
                </div>

                <div className="mt-seed-16 flex items-center gap-seed-8 text-[13px] text-[#555555]">
                  <Car className="h-4 w-4 shrink-0 text-seed-red" aria-hidden="true" />
                  <span>Ground-level reserved patient parking available directly in front of the building.</span>
                </div>

                <div className="mt-seed-8 flex items-center gap-seed-8 text-[13px] text-[#555555]">
                  <Building2 className="h-4 w-4 shrink-0 text-seed-red" aria-hidden="true" />
                  <span>Suite 215 is fully elevator accessible and ADA compliant.</span>
                </div>

                <div className="mt-seed-24 pt-seed-16 border-t border-[#EAE6DF]">
                  <a
                    href={tokens.brand.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" size="md" className="gap-seed-8 rounded-full shadow-sm">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Google Maps</span>
                    </Button>
                  </a>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-seed-12">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-[20px] font-semibold text-[#222222] tracking-tight">
                      Direct Telephony
                    </h2>
                    <p className="text-[13px] text-[#7C7C7C]">
                      Speak with our Charleston staff
                    </p>
                  </div>
                </div>

                <div className="mt-seed-20 space-y-seed-8 text-[15px] text-[#222222]">
                  <p>
                    <strong>Primary Phone:</strong>{' '}
                    <a href={tokens.brand.phoneHref} className="text-seed-red font-semibold hover:underline">
                      {tokens.brand.phone}
                    </a>
                  </p>
                  <p>
                    <strong>Non-Clinical Email:</strong>{' '}
                    <a href={`mailto:${tokens.brand.email}`} className="text-seed-red hover:underline">
                      {tokens.brand.email}
                    </a>
                  </p>
                </div>

                <div className="mt-seed-24 pt-seed-16 border-t border-[#EAE6DF]">
                  <a href={tokens.brand.phoneHref}>
                    <Button variant="primary" size="md" className="gap-seed-8 rounded-full shadow-sm">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Now: {tokens.brand.phone}</span>
                    </Button>
                  </a>
                </div>
              </Card>
            </div>

            {/* Hours of Operation & Privacy Policy */}
            <div className="space-y-seed-24">
              <Card>
                <div className="flex items-center gap-seed-12">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-seed-red-light text-seed-red">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-[20px] font-semibold text-[#222222] tracking-tight">
                      Operating Hours
                    </h2>
                    <p className="text-[13px] text-[#7C7C7C]">
                      Charleston Facility Schedule
                    </p>
                  </div>
                </div>

                <div className="mt-seed-20 divide-y divide-[#EAE6DF] text-[14px] text-[#222222]">
                  <div className="flex justify-between py-seed-10">
                    <span className="font-medium">Mon–Fri:</span>
                    <span className="text-[#555555]">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between py-seed-10">
                    <span className="font-medium">Sat:</span>
                    <span className="text-[#555555]">9:00 AM – 3:00 PM</span>
                  </div>
                  <div className="flex justify-between py-seed-10">
                    <span className="font-medium">Sun:</span>
                    <span className="text-[#7C7C7C]">Closed</span>
                  </div>
                </div>

                <p className="mt-seed-16 text-[12px] text-[#7C7C7C]">
                  Hours may vary on federal holidays. For urgent assistance when closed, please listen to our voicemail instructions or call 911 in a medical emergency.
                </p>
              </Card>

              {/* Strict Non-PHI Communication Notice */}
              <div className="rounded-2xl border border-seed-red/20 bg-seed-red-light/50 p-6 shadow-sm">
                <div className="flex items-start gap-seed-10">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-seed-red mt-0.5" aria-hidden="true" />
                  <div className="text-[13px] text-[#222222]">
                    <h3 className="font-bold text-seed-red">
                      Notice Regarding Email & Privacy:
                    </h3>
                    <p className="mt-seed-4 leading-relaxed text-[#555555]">
                      Please do not email confidential patient records, prescription orders, or personal health questions. Email is not an encrypted, secure channel for Protected Health Information (PHI). To discuss medications safely, please call our licensed pharmacists at <strong className="text-seed-red font-semibold">(843) 640-3036</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
