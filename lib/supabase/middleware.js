import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL   || ''
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

const isConfigured =
    Boolean(url) && !url.includes('placeholder') &&
    Boolean(key) && !key.includes('placeholder')

export async function updateSession(request) {
    // When Supabase is not configured, pass through with no cookie handling
    if (!isConfigured) return NextResponse.next({ request })

    let response = NextResponse.next({ request })
    const supabase = createServerClient(url, key, {
        cookies: {
            getAll()     { return request.cookies.getAll() },
            setAll(list) {
                list.forEach(({ name, value }) => request.cookies.set(name, value))
                response = NextResponse.next({ request })
                list.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
            },
        },
    })
    await supabase.auth.getUser()
    return response
}
