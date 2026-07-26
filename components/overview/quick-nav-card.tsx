import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'

interface QuickNavCardProps {
  href: string
  title: string
  description: string
  icon: LucideIcon
}

export function QuickNavCard({ href, title, description, icon: Icon }: QuickNavCardProps) {
  return (
    <Link href={href}>
      <GlassCard glow="violet" className="group h-full cursor-pointer">
        <div className="flex items-start justify-between">
          <div className="rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 p-2.5 transition-transform duration-200 group-hover:scale-110">
            <Icon className="h-5 w-5 text-violet-300" />
          </div>
          <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-300" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-zinc-100">{title}</h3>
        <p className="mt-1 text-xs text-zinc-400">{description}</p>
      </GlassCard>
    </Link>
  )
}
