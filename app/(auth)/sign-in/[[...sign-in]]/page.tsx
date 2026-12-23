import { SignIn } from '@clerk/nextjs'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { getAppUrl } from '@/lib/app-url'
import { getSafeSignInRedirect } from '@/lib/auth-redirect'

export default async function SignInPage({ searchParams }: {
  searchParams: Promise<{ redirect_url?: string | string[] }>
}) {
  const { redirect_url } = await searchParams
  const redirectUrl = Array.isArray(redirect_url) ? redirect_url[0] : redirect_url
  const forceRedirectUrl = getSafeSignInRedirect(redirectUrl, getAppUrl())

  return <main className="grid min-h-dvh place-items-center bg-muted/30 px-4 py-10">
    <div className="w-full max-w-md space-y-6 text-center">
      <div className="space-y-2">
        <Link href="/" className="text-2xl font-bold tracking-tight">Slot<span className="text-amber-600">ly</span></Link>
        <div><Badge variant="secondary">Built for barbers</Badge></div>
        <h1 className="text-xl font-semibold">Welcome back</h1>
      </div>
      <div className="flex justify-center"><SignIn forceRedirectUrl={forceRedirectUrl} /></div>
    </div>
  </main>
}
