'use client'
import { useState, useEffect, type FormEvent } from 'react'
import { MousePointer2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { GlassCard } from '@/components/shared/glass-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { TextGenerateEffect } from '@/components/ui/text-generate-effect'
import { Loader2, Zap, ShieldCheck, BarChart3, ArrowRight } from 'lucide-react'

const DEMO_ADMIN_EMAIL = 'admin@feeflow.dev'
const DEMO_ADMIN_PASSWORD = 'FeeFlowDemo@2026'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const features = [
  { icon: Zap, label: 'Dynamic Fee Engine', desc: 'Create, modify, and track any fee type instantly' },
  { icon: ShieldCheck, label: 'Omnichannel Payments', desc: 'UPI, cash, and cheque reconciliation in one place' },
  { icon: BarChart3, label: 'Real-time Insights', desc: 'Live revenue metrics and defaulter risk scoring' },
]

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [demoLoading, setDemoLoading] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [isVisible])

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
    <div className="flex min-h-screen relative overflow-hidden bg-[#050810] cursor-none">
      {/* Grid texture overlay */}
      <div
        className="pointer-none absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #64748b 1px, transparent 1px), linear-gradient(to bottom, #64748b 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Ambient orbs */}
      <motion.div
        className="pointer-events-none absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-cyan-500/25 blur-3xl"
        animate={{ x: [0, 80, 0], y: [0, 50, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 right-0 h-[32rem] w-[32rem] rounded-full bg-fuchsia-500/20 blur-3xl"
        animate={{ x: [0, -70, 0], y: [0, -40, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, -60, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Left branding panel — hidden on mobile */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
className="relative z-10 hidden lg:flex w-1/2 flex-col justify-center gap-6 p-14"      >
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="FeeFlow" width={140} height={24} className="shrink-0" />
        </div>

        <div className="space-y-10 max-w-md">
          <div>
            <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>
              <TextGenerateEffect
                words="Smart fee management, beautifully simple."
                className="text-4xl tracking-tight leading-tight"
                duration={0.5}
                gradientWords={['beautifully', 'simple']}
              />
            </div>
            <p className="mt-3 text-sm text-slate-400">
              One dashboard for fee collection, reconciliation, and financial insight — built for modern school admin teams.
            </p>
          </div>

          <div className="space-y-5">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-cyan-300">
                  <f.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">{f.label}</p>
                  <p className="text-xs text-slate-500">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right form panel */}
      <div className="relative z-10 flex w-full lg:w-1/2 items-center justify-center p-4">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full max-w-sm">
          <GlassCard>
            <motion.div variants={itemVariants} className="mb-6 flex items-center gap-2 lg:hidden">
              <Image src="/logo.svg" alt="FeeFlow" width={140} height={24} className="shrink-0" />
            </motion.div>

            <motion.div variants={itemVariants} className="mb-5 hidden lg:block">
              <h2 className="text-lg font-semibold text-slate-100">Welcome back</h2>
              <p className="text-xs text-slate-500">Sign in to your admin dashboard</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <motion.div variants={itemVariants} className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="focus-visible:ring-2 focus-visible:ring-cyan-400/50 transition-shadow"
                />
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="focus-visible:ring-2 focus-visible:ring-cyan-400/50 transition-shadow"
                />
              </motion.div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-sm text-rose-400"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.div variants={itemVariants}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  animate={{
                    boxShadow: [
                      '0 0 0px rgba(34,211,238,0)',
                      '0 0 22px rgba(34,211,238,0.45)',
                      '0 0 0px rgba(34,211,238,0)',
                    ],
                  }}
                  transition={{ boxShadow: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } }}
                  className="rounded-md"
                >
                  <Button type="submit" className="w-full gap-2 group" disabled={loading || demoLoading}>
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {loading ? 'Signing in…' : 'Sign in'}
                    {!loading && (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </Button>
                </motion.div>
              </motion.div>
            </form>

            <motion.div variants={itemVariants} className="my-4 flex items-center gap-8">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-slate-500">or</span>
              <div className="h-px flex-1 bg-white/10" />
            </motion.div>

            <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-1.5 border-violet-400/30 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20"
                onClick={handleDemoLogin}
                disabled={loading || demoLoading}
              >
                {demoLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                {demoLoading ? 'Signing in…' : 'Demo Admin Login'}
              </Button>
            </motion.div>

            <motion.p variants={itemVariants} className="mt-3 text-center text-xs text-slate-500">
              Demo credentials — Email: {DEMO_ADMIN_EMAIL}
            </motion.p>
          </GlassCard>
        </motion.div>
      </div>

      <motion.div
        className="pointer-events-none fixed z-50 text-cyan-300"
        animate={{ x: cursorPos.x - 2, y: cursorPos.y - 2, opacity: isVisible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.5 }}
      >
        <MousePointer2 className="h-5 w-5" />
      </motion.div>
    </div>
  )
}