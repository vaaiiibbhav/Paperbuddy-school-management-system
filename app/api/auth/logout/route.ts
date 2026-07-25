import { createServerClient } from '@/lib/supabase/server-client'

export async function POST() {
  const supabase = await createServerClient()
  await supabase.auth.signOut()
  return new Response(null, { status: 204 })
}
