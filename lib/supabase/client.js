import { createBrowserClient } from '@supabase/ssr'

const url  = process.env.NEXT_PUBLIC_SUPABASE_URL   || ''
const key  = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

/** True when real Supabase credentials are present in env */
export const isSupabaseConfigured =
    Boolean(url) &&
    !url.includes('placeholder') &&
    Boolean(key) &&
    !key.includes('placeholder')

/**
 * Browser-side Supabase client.
 * Returns null when credentials are not configured — callers must
 * check isSupabaseConfigured before making auth calls.
 */
export function createClient() {
    if (!isSupabaseConfigured) return null
    return createBrowserClient(url, key)
}
