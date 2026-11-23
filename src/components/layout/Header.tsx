'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { tokens } from '@/lib/tokens';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About Us', href: '/about' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const isTransparent = isHomePage && !isScrolled;

  // Handle scroll detection: transparent only in hero section, normal when scrolling
  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle Escape key to close mobile drawer
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const headerClasses = isHomePage
    ? `fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent border-b border-transparent shadow-none text-[#1A1715]'
          : 'bg-white/95 backdrop-blur-md border-b border-[#EAE6DF]/90 shadow-md text-[#1A1715]'
      }`
    : 'sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#EAE6DF]/80 shadow-xs translate-y-0 opacity-100 text-[#1A1715]';

  return (
    <header className={headerClasses}>
      <div className="mx-auto flex h-20 w-full max-w-[2000px] items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Brand Logo & Wordmark - Consistent Official AIRO Pharmacy Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="group flex items-center focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-seed-red focus-visible:ring-offset-2 rounded-lg flex-shrink-0"
            aria-label="AIRO Pharmacy - Home"
          >
            <Image
              src="/images/logo-airo-pharmacy.png"
              alt="AIRO Pharmacy Logo"
              width={180}
              height={34}
              priority
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>
        </div>

        {/* Desktop Navigation Menu Bar */}
        <nav
          className={`hidden lg:flex items-center gap-1 rounded-full p-1.5 transition-all duration-200 ${
            isTransparent
              ? 'bg-white/85 backdrop-blur-md border border-[#EAE6DF]/80 shadow-xs'
              : 'bg-[#F8F6F2] border border-[#EAE6DF] shadow-inner'
          }`}
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 sm:px-5 py-2 text-[14px] whitespace-nowrap rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red ${
                  isActive
                    ? 'font-bold bg-white text-seed-red shadow-xs'
                    : 'font-medium text-[#444444] hover:text-seed-red hover:bg-white/60'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button Group */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
          {/* Phone Circle Quick Link */}
          <a
            href={tokens.brand.phoneHref}
            className={`hidden sm:flex h-10 w-10 items-center justify-center rounded-full transition-all flex-shrink-0 ${
              isTransparent
                ? 'bg-white/85 border border-[#EAE6DF]/80 text-seed-red hover:bg-white hover:shadow-xs'
                : 'bg-[#F8F6F2] border border-[#EAE6DF] text-seed-red hover:bg-white hover:shadow-xs'
            }`}
            aria-label={`Call direct pharmacist line at ${tokens.brand.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          {/* Primary Pill Button with Diagonal Arrow */}
          <a
            href={tokens.brand.phoneHref}
            className="inline-flex flex-shrink-0"
            aria-label={`Call AIRO Pharmacy at ${tokens.brand.phone}`}
          >
            <Button
              variant="primary"
              size="sm"
              className="gap-2 text-[14px] font-semibold rounded-full px-5 py-2.5 shadow-sm whitespace-nowrap flex-shrink-0 bg-seed-red text-white hover:bg-seed-red-dark group"
            >
              <span className="hidden sm:inline whitespace-nowrap">{tokens.brand.phone}</span>
              <span className="sm:hidden whitespace-nowrap">Call</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Button>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-[#222222] hover:bg-[#F8F6F2] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-seed-red lg:hidden flex-shrink-0"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-seed-red" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-b px-6 py-6 shadow-lg lg:hidden border-[#EAE6DF] bg-white text-[#222222]"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation Menu">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[44px] py-2 text-[16px] font-semibold text-[#222222] hover:text-seed-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seed-red"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-[#EAE6DF]">
              <p className="text-[13px] font-semibold text-[#222222]">
                1027 Physicians Dr, Suite 215, Charleston, SC
              </p>
              <p className="text-[12px] mt-1 text-[#7C7C7C]">
                Mon–Fri 9am–6pm • Sat 9am–3pm
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
