import { createClient } from '@supabase/supabase-js'

const ADMIN_EMAIL = 'admin@feeflow.dev'
const ADMIN_PASSWORD = 'FeeFlow-Admin-2026!'

async function main() {
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

  const { data, error } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
  })

  if (error) throw error

  console.log(`Admin account created: ${data.user.email}`)
  console.log(`Password: ${ADMIN_PASSWORD}`)
  console.log('Change this password after first login. Do not re-run this script once the account exists — it will fail on the duplicate email, which is expected.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
