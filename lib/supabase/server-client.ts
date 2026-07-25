import { createServerClient as createSupabaseServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

/**
 * Cookies set via `cookies().set(...)` from `next/headers` inside a Route
 * Handler are applied to the outgoing response automatically by Next.js —
 * no manual propagation needed there. Response *headers* (e.g. the
 * `Cache-Control: private, no-store` header @supabase/ssr issues alongside
 * a fresh session) have no such automatic channel: `headers()` from
 * `next/headers` is read-only. So we collect those headers here and hand
 * them back to the caller, which must apply them to its own Response.
 */
export async function createServerClient() {
  const cookieStore = await cookies()
  const responseHeaders = new Headers()

  const supabase = createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
          Object.entries(headers).forEach(([key, value]) => {
            responseHeaders.set(key, value)
          })
        },
      },
      cookieOptions: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
      },
    }
  )

  return { supabase, responseHeaders }
}
