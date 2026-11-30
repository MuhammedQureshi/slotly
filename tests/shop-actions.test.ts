import { beforeEach, describe, expect, it, vi } from 'vitest'
import { saveShopDetails } from '@/app/(dashboard)/my-page/actions'

const db = vi.hoisted(() => ({
  auth: vi.fn(), revalidate: vi.fn(), update: vi.fn(),
  user: vi.fn(), page: vi.fn(), userFilter: vi.fn(), pageFilter: vi.fn(), writeFilter: vi.fn(),
}))
vi.mock('@clerk/nextjs/server', () => ({ auth: db.auth }))
vi.mock('next/cache', () => ({ revalidatePath: db.revalidate }))
vi.mock('@supabase/supabase-js', () => ({ createClient: () => ({
  from: (table: string) => {
    if (table === 'users') return { select: () => ({ eq: db.userFilter }) }
    if (table === 'booking_pages') return {
      select: () => ({eq: db.pageFilter}),
      update: db.update,
    }
    throw new Error(`Unexpected table ${table}`)
  },
}) }))

const pageId = '11111111-1111-4111-8111-111111111111'
function details(overrides: Record<string,string> = {}) {
  const form = new FormData()
  Object.entries({business_name:'  Test shop  ',description:'Haircuts',phone:'',email:'',...overrides})
    .forEach(([key,value]) => form.set(key,value))
  return form
}
beforeEach(() => {
  Object.values(db).forEach(mock => mock.mockReset())
  db.auth.mockResolvedValue({userId:'clerk-owner'})
  db.user.mockResolvedValue({data:{id:'owner'}})
  db.page.mockResolvedValue({data:{id:pageId,slug:'test-shop'}})
  db.userFilter.mockReturnValue({maybeSingle:db.user})
  db.pageFilter.mockReturnValue({eq:db.pageFilter,maybeSingle:db.page})
  db.update.mockReturnValue({eq:db.writeFilter})
  db.writeFilter.mockResolvedValue({error:null})
})

describe('shop details server action', () => {
  it('saves normalised details only after checking the authenticated owner', async () => {
    expect(await saveShopDetails(pageId,details())).toEqual({success:true})
    expect(db.userFilter).toHaveBeenCalledWith('clerk_user_id','clerk-owner')
    expect(db.pageFilter).toHaveBeenCalledWith('id',pageId)
    expect(db.pageFilter).toHaveBeenCalledWith('user_id','owner')
    expect(db.update).toHaveBeenCalledWith({business_name:'Test shop',description:'Haircuts',phone:null,email:null})
    expect(db.writeFilter).toHaveBeenCalledWith('id',pageId)
    expect(db.revalidate).toHaveBeenCalledWith('/my-page')
    expect(db.revalidate).toHaveBeenCalledWith('/book/test-shop')
  })
  it('refuses a signed-out save', async () => {
    db.auth.mockResolvedValue({userId:null})
    expect(await saveShopDetails(pageId,details())).toHaveProperty('error')
    expect(db.update).not.toHaveBeenCalled()
  })
  it('refuses another owner’s page', async () => {
    db.page.mockResolvedValue({data:null})
    expect(await saveShopDetails(pageId,details())).toHaveProperty('error')
    expect(db.update).not.toHaveBeenCalled()
  })
  it.each<Record<string,string>>([{business_name:' '},{email:'invalid-address'},{description:'x'.repeat(201)}])('rejects invalid details: %o', async (invalid) => {
    expect(await saveShopDetails(pageId,details(invalid))).toHaveProperty('error')
    expect(db.update).not.toHaveBeenCalled()
  })
  it('reports a failed database write without revalidating as if it succeeded', async () => {
    db.writeFilter.mockResolvedValue({error:{message:'Database unavailable'}})
    expect(await saveShopDetails(pageId,details())).toHaveProperty('error')
    expect(db.revalidate).not.toHaveBeenCalled()
  })
})
