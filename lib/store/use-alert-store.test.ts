import { describe, it, expect, beforeEach } from 'vitest'
import { useAlertStore, visibleAlerts } from './use-alert-store'
import { alerts } from '@/lib/mock-data'

describe('useAlertStore', () => {
  beforeEach(() => {
    useAlertStore.getState().resetDismissed()
  })

  it('starts with no dismissed alerts', () => {
    expect(useAlertStore.getState().dismissedIds).toEqual([])
  })

  it('records a dismissed alert id', () => {
    useAlertStore.getState().dismissAlert('alert-1')
    expect(useAlertStore.getState().dismissedIds).toEqual(['alert-1'])
  })

  it('does not record the same id twice', () => {
    useAlertStore.getState().dismissAlert('alert-1')
    useAlertStore.getState().dismissAlert('alert-1')
    expect(useAlertStore.getState().dismissedIds).toEqual(['alert-1'])
  })

  it('resetDismissed clears every dismissal', () => {
    useAlertStore.getState().dismissAlert('alert-1')
    useAlertStore.getState().dismissAlert('alert-2')
    useAlertStore.getState().resetDismissed()
    expect(useAlertStore.getState().dismissedIds).toEqual([])
  })
})

describe('visibleAlerts', () => {
  it('returns every alert when nothing is dismissed', () => {
    expect(visibleAlerts(alerts, [])).toHaveLength(alerts.length)
  })

  it('excludes dismissed alerts so the strip and the stat card agree on the count', () => {
    const dismissedIds = [alerts[0].id]
    const result = visibleAlerts(alerts, dismissedIds)
    expect(result).toHaveLength(alerts.length - 1)
    expect(result.some((alert) => alert.id === alerts[0].id)).toBe(false)
  })

  it('returns an empty list once all alerts are dismissed', () => {
    expect(visibleAlerts(alerts, alerts.map((alert) => alert.id))).toEqual([])
  })
})
