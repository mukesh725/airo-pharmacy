import React from 'react';
import Link from 'next/link';
import { Phone, ArrowLeft, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { tokens } from '@/lib/tokens';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-seed-16 py-seed-64 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-seed-xs bg-seed-red-light text-seed-red">
        <HelpCircle className="h-8 w-8" aria-hidden="true" />
      </div>
      <h1 className="mt-seed-24 font-primary text-seed-3xl font-bold text-seed-text-primary sm:text-seed-4xl">
        Page Not Found
      </h1>
      <p className="mx-auto mt-seed-16 max-w-md text-seed-md text-seed-text-secondary">
        We could not find the page you were looking for. If you need immediate prescription assistance, our Charleston clinical staff is available by phone.
      </p>

      <div className="mt-seed-32 flex flex-wrap items-center justify-center gap-seed-16">
        <Link href="/">
          <Button variant="secondary" size="md" className="gap-seed-8">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Button>
        </Link>
        <a href={tokens.brand.phoneHref}>
          <Button variant="primary" size="md" className="gap-seed-8">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {tokens.brand.phone}</span>
          </Button>
        </a>
      </div>
    </div>
  );
}

