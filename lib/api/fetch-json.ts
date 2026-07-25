export class ApiError extends Error {}

function redirectToLoginOn401(response: Response): void {
  if (response.status === 401) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    }
  }
}

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)

  if (response.status === 401) {
    redirectToLoginOn401(response)
    // Redirect is in flight; throw so callers stop processing, but this
    // specific error should never actually reach a toast/error UI.
    throw new ApiError('Session expired')
  }

  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new ApiError(body.error ?? `Request failed with status ${response.status}`)
  }
  return body
}

/**
 * Same contract as fetchJson, but for endpoints that return no body on
 * success (204 No Content) — e.g. DELETE/dismiss actions. Never calls
 * response.json() on the success path.
 */
export async function fetchNoBody(url: string, init?: RequestInit): Promise<void> {
  const response = await fetch(url, init)

  if (response.status === 401) {
    redirectToLoginOn401(response)
    throw new ApiError('Session expired')
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new ApiError(body.error ?? `Request failed with status ${response.status}`)
  }
}
