import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useAlertStore, visibleAlerts } from './use-alert-store'
import type { Alert } from '@/lib/mock-data/alerts'

const testAlerts: Alert[] = [
  { id: 'a1', message: 'Alert one', severity: 'high' },
  { id: 'a2', message: 'Alert two', severity: 'medium' },
]

describe('visibleAlerts', () => {
  it('excludes alerts whose id is in dismissedIds', () => {
    expect(visibleAlerts(testAlerts, ['a1'])).toEqual([testAlerts[1]])
  })

  it('returns all alerts when nothing is dismissed', () => {
    expect(visibleAlerts(testAlerts, [])).toEqual(testAlerts)
  })
})

describe('useAlertStore', () => {
  beforeEach(() => {
    useAlertStore.setState({ alerts: [], dismissedIds: [] })
    vi.restoreAllMocks()
  })

  it('loadAlerts populates alerts from the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => testAlerts }) as unknown as typeof fetch

    await useAlertStore.getState().loadAlerts()
    expect(useAlertStore.getState().alerts).toEqual(testAlerts)
  })

  it('dismissAlert adds the id to dismissedIds on success', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch

    await useAlertStore.getState().dismissAlert('a1')
    expect(useAlertStore.getState().dismissedIds).toEqual(['a1'])
  })

  it('dismissAlert is idempotent and does not re-call the API for an already-dismissed id', async () => {
    useAlertStore.setState({ dismissedIds: ['a1'] })
    const fetchMock = vi.fn()
    global.fetch = fetchMock as unknown as typeof fetch

    await useAlertStore.getState().dismissAlert('a1')
    expect(fetchMock).not.toHaveBeenCalled()
    expect(useAlertStore.getState().dismissedIds).toEqual(['a1'])
  })

  it('dismissAlert throws and leaves dismissedIds unchanged when the API fails', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Server error' }),
    }) as unknown as typeof fetch

    await expect(useAlertStore.getState().dismissAlert('a1')).rejects.toThrow('Server error')
    expect(useAlertStore.getState().dismissedIds).toEqual([])
  })

  it('resetDismissed clears dismissedIds', () => {
    useAlertStore.setState({ dismissedIds: ['a1', 'a2'] })
    useAlertStore.getState().resetDismissed()
    expect(useAlertStore.getState().dismissedIds).toEqual([])
  })
})
