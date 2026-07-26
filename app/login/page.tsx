'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { GlassCard } from '@/components/shared/glass-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// Demo-only convenience credentials for the seeded admin account (scripts/seed-admin.ts
// / scripts/seed.ts). Fine to expose here since this is the single, publicly-demoed
// admin account for this project, not a real customer's login.
const DEMO_ADMIN_EMAIL = 'admin@feeflow.dev'
const DEMO_ADMIN_PASSWORD = 'FeeFlowDemo@2026'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [demoLoading, setDemoLoading] = useState(false)

  async function performLogin(loginEmail: string, loginPassword: string) {
    setError(null)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error ?? 'Login failed.')
      router.push('/')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.')
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    await performLogin(email, password)
    setLoading(false)
  }

  async function handleDemoLogin() {
    setEmail(DEMO_ADMIN_EMAIL)
    setPassword(DEMO_ADMIN_PASSWORD)
    setDemoLoading(true)
    await performLogin(DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD)
    setDemoLoading(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <GlassCard className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-2">
          <div className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400" />
          <span className="text-lg font-semibold tracking-tight text-slate-100">FeeFlow</span>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading || demoLoading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-slate-500">or</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full gap-1.5 border-violet-400/30 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20"
          onClick={handleDemoLogin}
          disabled={loading || demoLoading}
        >
          {demoLoading ? 'Signing in…' : 'Demo Admin Login'}
        </Button>
        <p className="mt-3 text-center text-xs text-slate-500">
          Demo credentials — Email: {DEMO_ADMIN_EMAIL}
        </p>
      </GlassCard>
    </div>
  )
}
