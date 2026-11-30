'use server'

import { auth } from '@clerk/nextjs/server'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { supabaseAdmin } from '@/lib/supabase'

const serviceSchema = z.object({
  name: z.string().trim().min(1, 'Service name is required').max(100),
  duration_minutes: z.coerce.number().int().min(5).max(480),
  price: z
    .string()
    .optional()
    .refine((value) => !value || /^\d{1,5}(\.\d{1,2})?$/.test(value), {
      message: 'Enter a price up to £10,000 with at most two decimal places.',
    })
    .refine((value) => !value || Number(value) <= 10000, { message: 'Price cannot exceed £10,000.' }),
  description: z.string().trim().max(500, 'Max 500 characters').optional(),
})

function parseServiceInput(formData: FormData) {
  return serviceSchema.safeParse({
    name: formData.get('name'),
    duration_minutes: formData.get('duration_minutes'),
    price: formData.get('price'),
    description: formData.get('description'),
  })
}

async function resolveUser(clerkUserId: string) {
  const { data: user, error: userError } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('clerk_user_id', clerkUserId)
    .single()

  if (userError || !user) {
    return { error: 'User account not found. Make sure your Clerk webhook has synced.' }
  }

  return { user }
}

async function resolveBookingPage(
  supabase: typeof supabaseAdmin,
  bookingPageId: string,
  userId: string,
) {
  const { data: bookingPage, error: bookingPageError } = await supabaseAdmin
    .from('booking_pages')
    .select('id')
    .eq('id', bookingPageId)
    .eq('user_id', userId)
    .single()

  if (bookingPageError || !bookingPage) {
    return { error: 'Booking page not found.' }
  }

  return { bookingPage }
}

async function resolveServiceOwnership(
  serviceId: string,
  userId: string,
) {
  const { data: service, error: serviceError } = await supabaseAdmin
    .from('services')
    .select('booking_page_id')
    .eq('id', serviceId)
    .single()

  if (serviceError || !service) {
    return { error: 'Service not found.' }
  }

  const { data: bookingPage, error: bookingPageError } = await supabaseAdmin
    .from('booking_pages')
    .select('id')
    .eq('id', service.booking_page_id)
    .eq('user_id', userId)
    .single()

  if (bookingPageError || !bookingPage) {
    return { error: 'Unauthorized.' }
  }

  return { service, bookingPage }
}

export async function createService(formData: FormData) {
  const { userId: clerkUserId } = await auth()
  if (!clerkUserId) {
    return { error: 'You must be logged in.' }
  }

  const parsed = parseServiceInput(formData)
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? 'Invalid service data.' }
  }

  const { name, duration_minutes, price, description } = parsed.data
  const pageIdResult = z.string().uuid().safeParse(formData.get('booking_page_id'))
  if (!pageIdResult.success) return { error: 'Booking page not found.' }
  const bookingPageId = pageIdResult.data

  const userResult = await resolveUser(clerkUserId)
  if ('error' in userResult) return userResult

  const pageResult = await resolveBookingPage(
    supabaseAdmin,
    bookingPageId,
    userResult.user.id,
  )
  if ('error' in pageResult) return pageResult

  const pricePence = price ? Math.round(Number(price) * 100) : null

  const { error: insertError } = await supabaseAdmin
    .from('services')
    .insert({
      booking_page_id: bookingPageId,
      name,
      duration_minutes,
      price_pence: pricePence,
      description,
    })

  if (insertError) {
    return { error: 'Error creating service. Please try again.' }
  }

  revalidatePath('/services')
}

export async function updateService(formData: FormData) {
  const { userId: clerkUserId } = await auth()
  if (!clerkUserId) {
    return { error: 'You must be logged in.' }
  }

  const serviceIdResult = z.string().uuid().safeParse(formData.get('service_id'))
  if (!serviceIdResult.success) return { error: 'Service not found.' }
  const serviceId = serviceIdResult.data

  const parsed = parseServiceInput(formData)
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? 'Invalid service data.' }
  }

  const userResult = await resolveUser(clerkUserId)
  if ('error' in userResult) return userResult

  const ownership = await resolveServiceOwnership(serviceId, userResult.user.id)
  if ('error' in ownership) return ownership

  const { name, duration_minutes, price, description } = parsed.data
  const pricePence = price ? Math.round(Number(price) * 100) : null

  const { error: updateError } = await supabaseAdmin
    .from('services')
    .update({
      name,
      duration_minutes,
      price_pence: pricePence,
      description,
    })
    .eq('id', serviceId)

  if (updateError) {
    return { error: 'Error updating service. Please try again.' }
  }

  revalidatePath('/services')
}

export async function deleteService(formData: FormData) {
  const { userId: clerkUserId } = await auth()
  if (!clerkUserId) {
    return { error: 'You must be logged in.' }
  }

  const serviceIdResult = z.string().uuid().safeParse(formData.get('service_id'))
  if (!serviceIdResult.success) return { error: 'Service not found.' }
  const serviceId = serviceIdResult.data

  const userResult = await resolveUser(clerkUserId)
  if ('error' in userResult) return userResult

  const ownership = await resolveServiceOwnership(serviceId, userResult.user.id)
  if ('error' in ownership) return ownership

  const { error: deleteError } = await supabaseAdmin
    .from('services')
    .delete()
    .eq('id', serviceId)

  if (deleteError) {
    return { error: 'Error deleting service. Please try again.' }
  }

  revalidatePath('/services')
}
