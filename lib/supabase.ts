import 'server-only'
import { createClient } from '@supabase/supabase-js'

const required = (key: string) => {
  const value = process.env[key]
  if (!value && process.env.NODE_ENV !== 'test') {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value || ''
}

const supabaseUrl = required('NEXT_PUBLIC_SUPABASE_URL')
const supabaseAnonKey = required('NEXT_PUBLIC_SUPABASE_ANON_KEY')
const supabaseServiceRoleKey = required('SUPABASE_SERVICE_ROLE_KEY')

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey)
