'use client'

import { useAuth } from '@clerk/nextjs'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function ProPricingCta() {
  const { isLoaded, isSignedIn } = useAuth()
  const href = isLoaded && isSignedIn ? '/billing' : '/sign-up'
  const label = isLoaded && isSignedIn ? 'Upgrade to Pro' : 'Start free, upgrade anytime'

  return (
    <Link
      href={href}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
    >
      {label}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  )
}
