export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(value: string | Date): string {
  const date = typeof value === 'string' ? new Date(value) : value
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

export function formatDateRangeLabel(from: string | null, to: string | null): string {
  if (!from && !to) return 'All time'
  if (from && !to) return `From ${formatDate(from)}`
  if (!from && to) return `Until ${formatDate(to)}`
  return `${formatDate(from as string)} - ${formatDate(to as string)}`
}
