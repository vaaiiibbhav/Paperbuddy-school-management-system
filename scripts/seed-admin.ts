import { randomBytes } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'

const ADMIN_EMAIL = 'admin@feeflow.dev'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? randomBytes(12).toString('base64url')

async function main() {
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
  })

  if (error) throw error

  console.log(`Admin account created: ${data.user.email}`)
  console.log(`Password: ${ADMIN_PASSWORD}`)
  console.log('This password is only ever shown here — copy it now. Change it after first login. Do not re-run this script once the account exists.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
