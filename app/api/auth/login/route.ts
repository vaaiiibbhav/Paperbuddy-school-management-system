import { createServerClient } from '@/lib/supabase/server-client'

export async function POST(request: Request) {
  const body = await request.json()

  if (!body.email || !body.password) {
    return Response.json({ error: 'Email and password are required.' }, { status: 400 })
  }

  const supabase = await createServerClient()
  const { error } = await supabase.auth.signInWithPassword({ email: body.email, password: body.password })

  if (error) return Response.json({ error: error.message }, { status: 401 })
  return new Response(null, { status: 204 })
}
