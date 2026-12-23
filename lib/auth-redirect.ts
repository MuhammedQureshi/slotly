/** Keep Clerk's requested post-sign-in destination when it points back to Slotly. */
export function getSafeSignInRedirect(redirectUrl: string | undefined, appUrl: string) {
  if (!redirectUrl) return '/dashboard'

  if (redirectUrl.startsWith('/') && !redirectUrl.startsWith('//') && !redirectUrl.includes('\\')) {
    return redirectUrl
  }

  try {
    const requested = new URL(redirectUrl)
    const appOrigin = new URL(appUrl).origin
    if (requested.origin !== appOrigin) return '/dashboard'
    return `${requested.pathname}${requested.search}${requested.hash}`
  } catch {
    return '/dashboard'
  }
}
