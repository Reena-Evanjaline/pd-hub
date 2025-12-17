'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState('/');

  useEffect(() => {
    // close mobile menu on resize to desktop
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener('resize', onResize);

    // sticky + shadow on scroll
    const onScroll = () => setScrolled(window.scrollY > 6);
    window.addEventListener('scroll', onScroll);
    onScroll();

    // simple active link (client-side)
    setActivePath(window.location.pathname);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div
        className={cx(
          'w-full bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 transition',
          scrolled ? 'border-b border-slate-200/70 shadow-sm' : 'border-b border-transparent'
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 shadow-sm">
              <Leaf className="h-5 w-5 text-white" />
            </span>
            <div className="leading-tight">
              <div className="text-base font-semibold text-slate-900">PD Hub</div>
              <div className="text-[11px] font-medium text-slate-500">Development Practice</div>
            </div>
          </Link>

          {/* Center: Links (desktop) */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-slate-100 p-1">
            {NAV_ITEMS.map((item) => {
              const active = activePath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cx(
                    'rounded-full px-4 py-2 text-sm font-medium transition',
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right: CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/get-started"
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
            >
              Get Started
            </Link>

            <button
              type="button"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={cx(
            'md:hidden overflow-hidden transition-[max-height] duration-300',
            open ? 'max-h-[420px]' : 'max-h-0'
          )}
        >
          <div className="border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = activePath === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cx(
                        'rounded-xl px-4 py-3 text-sm font-medium transition',
                        active
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/get-started"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-full justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
