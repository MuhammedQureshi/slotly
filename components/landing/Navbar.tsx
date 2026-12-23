'use client'

import { useState } from 'react'
import { useAuth } from '@clerk/nextjs'
import { ArrowRight, Menu, X } from 'lucide-react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Preview', href: '#preview' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isLoaded, isSignedIn } = useAuth()
  const showDashboard = isLoaded && isSignedIn

  return (
    <header className="sticky top-0 z-40 border-b border-stone-800/80 bg-stone-950/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-white transition hover:opacity-90"
        >
          Slot<span className="text-amber-400">ly</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {showDashboard ? (
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-amber-400 px-4 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
            >
              Open dashboard
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-300 transition hover:text-white"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-amber-400 px-4 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
              >
                Start free
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 md:hidden">
          <Link
            href={showDashboard ? '/dashboard' : '/sign-up'}
            className="inline-flex h-9 items-center rounded-lg bg-amber-400 px-3.5 text-xs font-semibold text-stone-950 transition hover:bg-amber-300"
          >
            {showDashboard ? 'Dashboard' : 'Start free'}
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="grid size-9 place-items-center rounded-lg border border-stone-800 bg-stone-900 text-stone-200 transition hover:border-stone-700 hover:text-white"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-stone-800 bg-stone-950 px-5 py-4 md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-stone-200 transition hover:bg-stone-900 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-stone-800 pt-4">
            {showDashboard ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 text-sm font-semibold text-stone-950"
              >
                Open dashboard
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 text-sm font-semibold text-stone-950"
                >
                  Create your free booking page
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-stone-800 bg-stone-900 px-4 text-sm font-semibold text-stone-100"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
