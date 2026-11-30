import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import '@/proxy'

const mocks = vi.hoisted(() => ({ run:vi.fn(), options:vi.fn(), protect:vi.fn(), account:vi.fn() }))
vi.mock('@clerk/nextjs/server', async importOriginal => {
  const actual = await importOriginal<typeof import('@clerk/nextjs/server')>()
  return {...actual,clerkMiddleware:(handler: (...args: unknown[]) => unknown, options:unknown) => {
    mocks.run.mockImplementation(handler)
    mocks.options(options)
    return handler
  }}
})
vi.mock('@/lib/supabase', () => ({supabaseAdmin:{from:() => ({select:() => ({eq:() => ({maybeSingle:mocks.account})})})}}))
const auth = Object.assign(vi.fn(),{protect:mocks.protect})
beforeEach(() => {
  auth.mockResolvedValue({userId:'clerk-owner'})
  mocks.protect.mockReset()
  mocks.account.mockResolvedValue({data:{id:'owner',onboarding_complete:true}})
})
describe('public routes and onboarding redirects', () => {
  it('uses the application sign-in pages rather than the unconfigured accounts domain', () => {
    // The middleware call is captured at module evaluation, before test cleanup.
    expect(mocks.options.mock.calls[0]?.[0]).toMatchObject({signInUrl:'/sign-in',signUpUrl:'/sign-up'})
  })
  it.each(['/','/privacy','/cookies','/terms','/book/test-shop','/cancel/test-token','/sign-in','/sign-up'])('keeps %s public', async path => {
    await mocks.run(auth,new NextRequest(`https://slotlyapp.uk${path}`))
    expect(mocks.protect).not.toHaveBeenCalled()
  })
  it.each(['/dashboard','/bookings','/my-page','/services','/customers','/stats','/settings','/billing'])('protects %s',async path => {
    await mocks.run(auth,new NextRequest(`https://slotlyapp.uk${path}`))
    expect(mocks.protect).toHaveBeenCalledOnce()
  })
  it('sends an incomplete account to onboarding',async () => {
    mocks.account.mockResolvedValue({data:{id:'owner',onboarding_complete:false}})
    const response = await mocks.run(auth,new NextRequest('https://slotlyapp.uk/dashboard'))
    expect(response.headers.get('location')).toBe('https://slotlyapp.uk/onboarding')
  })
  it('keeps completed accounts out of onboarding',async () => {
    const response = await mocks.run(auth,new NextRequest('https://slotlyapp.uk/onboarding'))
    expect(response.headers.get('location')).toBe('https://slotlyapp.uk/dashboard')
  })
})
