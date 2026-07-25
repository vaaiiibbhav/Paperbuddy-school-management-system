export function toRouteError(error: { message: string; code?: string }): { body: { error: string }; status: number } {
  // Postgres error codes: https://www.postgresql.org/docs/current/errcodes-appendix.html
  if (error.code === '23514' || error.code === '23502' || error.code === '23503') {
    // check constraint violation / not-null violation / FK violation — bad input, not a server bug
    return { body: { error: 'Invalid or missing data.' }, status: 400 }
  }
  if (error.code === '22P02') {
    // invalid input syntax (e.g. malformed uuid)
    return { body: { error: 'Invalid ID or field format.' }, status: 400 }
  }
  if (error.code === 'PGRST116') {
    // PostgREST: no rows found for .single()
    return { body: { error: 'Not found.' }, status: 404 }
  }
  return { body: { error: 'Something went wrong. Please try again.' }, status: 500 }
}

/**
 * Converts an unknown thrown value (e.g. from a try/catch around a
 * non-Supabase-query call) into the same shape toRouteError produces,
 * falling back to a generic message when the error doesn't look like a
 * Postgres/PostgREST error.
 */
export function toRouteErrorFromUnknown(
  error: unknown,
  fallbackMessage: string
): { body: { error: string }; status: number } {
  if (error && typeof error === 'object' && 'message' in error && typeof (error as { message: unknown }).message === 'string') {
    return toRouteError(error as { message: string; code?: string })
  }
  return toRouteError({ message: fallbackMessage })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- parsed body shape varies per route; each route narrows the fields it reads.
export async function parseRequestJson(request: Request): Promise<{ ok: true; data: any } | { ok: false }> {
  try {
    const data = await request.json()
    if (data === null || typeof data !== 'object') return { ok: false }
    return { ok: true, data }
  } catch {
    return { ok: false }
  }
}
