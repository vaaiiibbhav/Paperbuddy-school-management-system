import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  iconClassName?: string
  showWordmark?: boolean
}

export function Logo({ className, iconClassName, showWordmark = true }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={cn('h-8 w-8 shrink-0', iconClassName)}
        role="img"
        aria-label="FeeFlow"
      >
        <rect width="32" height="32" rx="9" fill="#4f46e5" />
        {/* Interlocking "F" monogram */}
        <rect x="9.5" y="7.5" width="14" height="3.4" rx="1.4" fill="#fafafa" />
        <rect x="9.5" y="7.5" width="3.4" height="17" rx="1.4" fill="#fafafa" />
        <rect x="9.5" y="14.3" width="9.5" height="3.4" rx="1.4" fill="#fafafa" />
        {/* Flow nodes trailing off the monogram, suggesting motion */}
        <circle cx="23.5" cy="21.5" r="2" fill="#34d399" />
        <circle cx="19.6" cy="24.8" r="1.3" fill="#34d399" opacity="0.7" />
        <circle cx="16.6" cy="27" r="0.8" fill="#34d399" opacity="0.4" />
      </svg>
      {showWordmark && <span className="text-lg font-bold tracking-tight text-zinc-50">FeeFlow</span>}
    </div>
  )
}
