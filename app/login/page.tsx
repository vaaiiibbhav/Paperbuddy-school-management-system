'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/shared/logo'
import { Label } from '@/components/ui/label'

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
    <div
      className="flex min-h-screen items-center justify-center bg-zinc-950 p-4 [background-image:radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px]"
    >
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-2xl backdrop-blur-md">
          <div className="mb-6 text-center">
            <h1 className="text-lg font-semibold tracking-tight text-zinc-50">Welcome back</h1>
            <p className="mt-1 text-sm text-zinc-400">Sign in to your admin dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-zinc-300">
                Email
              </Label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-zinc-300">
                Password
              </Label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
              />
            </div>

            {error && <p className="text-sm text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={loading || demoLoading}
              className="flex h-11 w-full items-center justify-center rounded-lg bg-zinc-100 font-semibold text-zinc-950 transition-all hover:bg-zinc-200 disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-zinc-800" />
            <span className="text-xs text-zinc-500">or</span>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading || demoLoading}
            className="flex h-11 w-full items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 font-medium text-zinc-200 transition-all hover:bg-zinc-800 disabled:opacity-60"
          >
            {demoLoading ? 'Signing in…' : 'Demo Admin Login'}
          </button>
          <p className="mt-3 text-center text-xs text-zinc-500">Demo credentials — Email: {DEMO_ADMIN_EMAIL}</p>
        </div>

        <div className="mt-6 text-center">
          <span className="font-mono text-xs text-zinc-500">
            Crafted with precision by <span className="font-semibold text-zinc-300">Team Rocket 🚀</span>
          </span>
        </div>
      </div>
    </div>
  )
}
