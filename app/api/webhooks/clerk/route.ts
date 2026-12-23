import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { supabaseAdmin } from '@/lib/supabase'
import type { WebhookEvent } from '@clerk/nextjs/server'
import { readRequestText, RequestBodyTooLargeError } from '@/lib/request-body'

export async function POST(req: Request) {
  const secret = process.env.CLERK_WEBHOOK_SECRET
  if (!secret) {
    console.error('Clerk webhook is missing its signing secret')
    return new Response('Webhook is not configured', { status: 503 })
  }

  let payload: string
  try {
    payload = await readRequestText(req, 1024 * 1024)
  } catch (error) {
    return new Response(error instanceof RequestBodyTooLargeError ? 'Payload too large' : 'Invalid payload', {
      status: error instanceof RequestBodyTooLargeError ? 413 : 400,
    })
  }
  const headersList = await headers()

  const svix_id = headersList.get('svix-id')
  const svix_timestamp = headersList.get('svix-timestamp')
  const svix_signature = headersList.get('svix-signature')

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Missing headers', { status: 400 })
  }

  const wh = new Webhook(secret)

  let event: WebhookEvent

  try {
    event = wh.verify(payload, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Webhook verification failed:', err)
    return new Response('Bad signature', { status: 400 })
  }

  console.log('Event type:', event.type)

  if (event.type === 'user.created' || event.type === 'user.updated') {
    const { id, email_addresses, first_name, last_name } = event.data
    const email = email_addresses[0]?.email_address

    if (!email) {
      console.error(`Clerk ${event.type} event ${id} is missing an email address`)
      return new Response('User email is required', { status: 400 })
    }

    const { error } = await supabaseAdmin
      .from('users')
      .upsert(
        {
          clerk_user_id: id,
          email,
          full_name: [first_name, last_name].filter(Boolean).join(' '),
        },
        { onConflict: 'clerk_user_id' }
      )

    if (error) {
      console.error('Supabase error:', error)
      return new Response('Unable to sync user', { status: 500 })
    }
  }

  return new Response('OK')
}
