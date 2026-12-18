'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../lib/content';
import { APP_HREF } from '../../lib/routes';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#B99A5D]/30 bg-[#122219]/95 text-[#F7EFDF] backdrop-blur-md">
      <div className="lp-container flex h-[76px] items-center justify-between gap-6">
        {/* Left: Ivory serif Eureka wordmark */}
        <Link
          href="#top"
          className="lp-serif text-2xl font-bold tracking-tight text-[#F7EFDF] transition-opacity hover:opacity-90"
        >
          Eureka
        </Link>

        {/* Center: Restrained academic navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F7EFDF]/82 transition-colors hover:text-[#F7EFDF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Primary entry into Eureka */}
        <div className="flex items-center gap-3">
          <Link
            href={APP_HREF}
            className="hidden min-h-[42px] items-center gap-2 rounded-[6px] border border-[#F7EFDF]/85 bg-[#F2E8D5] px-4 py-2 text-sm font-semibold text-[#122219] transition hover:bg-[#F7EFDF] sm:inline-flex"
          >
            Enter Classroom
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="lp-mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[#F7EFDF]/25 text-[#F7EFDF] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {mobileOpen && (
        <div
          id="lp-mobile-nav"
          className="border-t border-[#B99A5D]/25 bg-[#122219] px-5 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-[6px] px-3 py-3 text-base font-medium text-[#F7EFDF]/90 transition hover:bg-[#1C3026]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href={APP_HREF}
              onClick={() => setMobileOpen(false)}
              className="lp-btn-ivory mt-3 w-full"
            >
              Enter Classroom
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
