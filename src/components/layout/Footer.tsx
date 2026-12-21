import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Mail, AlertTriangle, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { tokens } from '@/lib/tokens';

export function Footer() {
  return (
    <footer className="w-full bg-[#F8F6F2] text-[#222222] border-t border-[#EAE6DF]">
      {/* Top Clinical & Emergency Notice Bar */}
      <div className="border-b border-[#EAE6DF] bg-[#F1EFEA] px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1360px] items-center gap-2.5 text-[13px] text-[#555555]">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <p>
            In a medical emergency, call <strong className="text-seed-red">911</strong>. This website does not collect health information.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div>
            <Link href="/" className="inline-block" aria-label="AIRO Pharmacy Home">
              <Image
                src="/images/logo-airo-pharmacy.png"
                alt="AIRO Pharmacy Logo"
                width={180}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-[14px] text-[#555555] leading-relaxed">
              {tokens.brand.tagline}
            </p>
            <p className="mt-3 text-[13px] text-[#7C7C7C] leading-relaxed">
              Independent community pharmacy proudly serving Charleston, West Ashley, and the Lowcountry.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-seed-red border border-[#EAE6DF] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Licensed by the South Carolina Board of Pharmacy, permit PY.24529PY.</span>
            </div>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-seed-red font-sans">
              Contact & Location
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#444444]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-seed-red mt-1" aria-hidden="true" />
                <div>
                  <a
                    href={tokens.brand.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-seed-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red"
                  >
                    {tokens.brand.address.full}
                  </a>
                  <p className="text-[12px] text-[#7C7C7C] mt-0.5">
                    [Parking and which entrance to use]
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-seed-red" aria-hidden="true" />
                <a
                  href={tokens.brand.phoneHref}
                  className="hover:text-seed-red transition-colors font-semibold text-[#222222] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red"
                >
                  Phone: {tokens.brand.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[12px] font-bold text-seed-red uppercase tracking-wider w-4 text-center">F</span>
                <span className="text-[#444444]">Fax: (843) 459-7766</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-seed-red" aria-hidden="true" />
                <a
                  href={`mailto:${tokens.brand.email}`}
                  className="hover:text-seed-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red"
                >
                  {tokens.brand.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 rounded-2xl bg-white p-3.5 border border-[#EAE6DF] text-[12px] text-[#555555]">
              <p className="font-bold text-[#222222] mb-1">Hours:</p>
              <p>Mon–Fri: 9:00 AM – 6:00 PM</p>
              <p>Sat: 9:00 AM – 3:00 PM</p>
              <p className="text-seed-red font-medium">Sun: Closed</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-seed-red font-sans">
              Explore AIRO
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#555555]">
              <li>
                <Link href="/how-it-works" className="hover:text-seed-red transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red font-semibold text-[#222222]">
                  <span>How It Works</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-seed-red" />
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#compounding" className="hover:text-seed-red transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  <span>Custom Compounding</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-seed-red" />
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#transfer" className="hover:text-seed-red transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  <span>Prescription Transfers</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-seed-red" />
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#delivery" className="hover:text-seed-red transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  <span>Charleston Delivery</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-seed-red" />
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#sync" className="hover:text-seed-red transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  <span>Refill Synchronization</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-seed-red" />
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#insurance" className="hover:text-seed-red transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  <span>Insurance & Pricing</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-seed-red" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-seed-red transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red font-semibold text-[#222222]">
                  <span>About Us & Location</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-seed-red" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Privacy & Legal */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-seed-red font-sans">
              Privacy & Legal
            </h3>
            <div className="mt-4 rounded-2xl bg-white p-3.5 border border-[#EAE6DF] text-[12px] text-[#555555]">
              <div className="flex items-center gap-2 font-bold text-[#222222] mb-1">
                <ShieldCheck className="h-4 w-4 text-seed-red" aria-hidden="true" />
                <span>Zero PHI Collection:</span>
              </div>
              <p className="leading-relaxed">
                To protect your health privacy, this website does not collect medical histories, prescription lists, or insurance numbers.
              </p>
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-[#666666]">
              <li>
                <Link href="/legal/privacy" className="hover:text-seed-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  HIPAA Notice of Privacy Practices
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-seed-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  Website Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/legal/accessibility" className="hover:text-seed-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red">
                  WCAG 2.2 AA Accessibility Statement
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-[#EAE6DF] flex flex-col sm:flex-row items-center justify-between text-[13px] text-[#7C7C7C] gap-4">
          <p>© {new Date().getFullYear()} Airo Pharmacy. All rights reserved. Licensed by the South Carolina Board of Pharmacy, permit PY.24529PY.</p>
          <p className="text-[12px]">Prescription dispensing, clinical assessments, and medication reviews are conducted exclusively by licensed pharmacists at our Charleston location.</p>
        </div>
      </div>
    </footer>
  );
}
