import { createServerClient } from '@/lib/supabase/server-client'
import { parseRequestJson } from '@/lib/api/route-error'

export async function POST(request: Request) {
  const parsed = await parseRequestJson(request)
  if (!parsed.ok) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }
  const body = parsed.data

  if (!body.email || !body.password) {
    return Response.json({ error: 'Email and password are required.' }, { status: 400 })
  }

  const { supabase, responseHeaders } = await createServerClient()
  const { error } = await supabase.auth.signInWithPassword({ email: body.email, password: body.password })

  if (error) return Response.json({ error: error.message }, { status: 401, headers: responseHeaders })
  return new Response(null, { status: 204, headers: responseHeaders })
}
