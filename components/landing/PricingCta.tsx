'use client'

import { useAuth } from '@clerk/nextjs'
import Link from 'next/link'

export function ProPricingCta() {
  const { isLoaded, isSignedIn } = useAuth()
  const href = isLoaded && isSignedIn ? '/billing' : '/sign-up'
  const label = isLoaded && isSignedIn ? 'Upgrade to Pro' : 'Start with Pro'

  return (
    <Link
      href={href}
      className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground transition hover:opacity-90"
    >
      {label}
    </Link>
  )
}
