/**
 * Server-side Supabase client (uses service role key — never expose to browser).
 * Import this only in server functions (createServerFn handlers).
 */
import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

export function createServerSupabaseClient() {
  const supabaseUrl = process.env['SUPABASE_URL']
  const serviceRoleKey = process.env['SUPABASE_SERVICE_ROLE_KEY']

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Check your .env file.',
    )
  }

  return createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}
