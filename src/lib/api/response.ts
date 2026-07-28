export interface ApiMeta {
  page?: number;
  pageSize?: number;
  total?: number;
  pageCount?: number;
}

export function successResponse<T>(data: T, init?: ResponseInit) {
  return Response.json({ success: true, data }, init);
}

export function errorResponse(message: string, status = 400, details?: unknown) {
  return Response.json({ success: false, error: { message, details } }, { status });
}

export function paginationResponse<T>(data: T[], meta: Required<ApiMeta>) {
  return Response.json({ success: true, data, meta });
}
