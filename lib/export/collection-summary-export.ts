import { toCsv } from './csv'
import type { CsvColumn } from './csv'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'

export interface CollectionSummaryExportRow {
  month: string
  collected: number
}

export const COLLECTION_SUMMARY_COLUMNS: CsvColumn<CollectionSummaryExportRow>[] = [
  { key: 'month', label: 'Month' },
  { key: 'collected', label: 'Collected Amount' },
]

export function buildCollectionSummaryRows(
  monthlyTrend: DashboardAnalytics['monthlyTrend']
): CollectionSummaryExportRow[] {
  return monthlyTrend.map((point) => ({ month: point.month, collected: point.collected }))
}

export function collectionSummaryToCsv(rows: CollectionSummaryExportRow[]): string {
  return toCsv(rows, COLLECTION_SUMMARY_COLUMNS)
}
