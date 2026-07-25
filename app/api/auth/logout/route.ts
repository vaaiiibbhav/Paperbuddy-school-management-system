import { createServerClient } from '@/lib/supabase/server-client'

export async function POST() {
  const { supabase, responseHeaders } = await createServerClient()
  await supabase.auth.signOut()
  return new Response(null, { status: 204, headers: responseHeaders })
}
