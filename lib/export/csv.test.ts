import { describe, it, expect } from 'vitest'
import { toCsv } from './csv'
import type { CsvColumn } from './csv'

interface TestRow {
  name: string
  amount?: number
}

describe('toCsv', () => {
  const columns: CsvColumn<TestRow>[] = [
    { key: 'name', label: 'Name' },
    { key: 'amount', label: 'Amount' },
  ]

  it('renders a header row followed by one row per data row', () => {
    const csv = toCsv(
      [
        { name: 'Aarav', amount: 1000 },
        { name: 'Priya', amount: 500 },
      ],
      columns
    )
    expect(csv).toBe('Name,Amount\r\nAarav,1000\r\nPriya,500')
  })

  it('returns just the header row for an empty dataset', () => {
    expect(toCsv([], columns)).toBe('Name,Amount')
  })

  it('quotes and escapes a cell containing a comma', () => {
    const csv = toCsv([{ name: 'Sharma, Aarav', amount: 1000 }], columns)
    expect(csv).toBe('Name,Amount\r\n"Sharma, Aarav",1000')
  })

  it('quotes and doubles embedded quote characters', () => {
    const csv = toCsv([{ name: 'The "Champ"', amount: 1000 }], columns)
    expect(csv).toBe('Name,Amount\r\n"The ""Champ""",1000')
  })

  it('quotes a cell containing a newline', () => {
    const csv = toCsv([{ name: 'Aarav\nSharma', amount: 1000 }], columns)
    expect(csv).toBe('Name,Amount\r\n"Aarav\nSharma",1000')
  })

  it('renders a missing field as an empty cell', () => {
    const csv = toCsv([{ name: 'Aarav' }], columns)
    expect(csv).toBe('Name,Amount\r\nAarav,')
  })
})
