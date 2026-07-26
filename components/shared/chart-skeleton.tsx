interface ChartSkeletonProps {
  height?: number
}

export function ChartSkeleton({ height = 220 }: ChartSkeletonProps) {
  return <div className="animate-pulse rounded-xl border border-zinc-800/80 bg-zinc-900/50" style={{ height }} />
}
