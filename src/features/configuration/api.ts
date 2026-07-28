import type {
  ConfigurationListQuery,
  ConfigurationListResult,
  ConfigurationModuleDefinition,
  ConfigurationPagination,
  ConfigurationRecord,
} from "./types";

type ApiErrorPayload = {
  error?: {
    message?: string;
    code?: string;
  };
  message?: string;
};

async function parseResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json().catch(() => ({}))) as ApiErrorPayload & {
    success?: boolean;
    data?: unknown;
    pagination?: ConfigurationPagination;
  };

  if (!response.ok || payload.success === false) {
    throw new Error(payload.error?.message ?? payload.message ?? "Configuration request failed.");
  }

  return payload as T;
}

function buildQuery(query: ConfigurationListQuery) {
  const params = new URLSearchParams();

  params.set("page", String(query.page));
  params.set("pageSize", String(query.pageSize));

  if (query.search) params.set("search", query.search);
  if (query.status && query.status !== "all") params.set("status", query.status);
  if (query.sortBy) params.set("sortBy", query.sortBy);
  if (query.sortOrder) params.set("sortOrder", query.sortOrder);

  return params.toString();
}

function normalizeList(payload: {
  data?: unknown;
  pagination?: Partial<ConfigurationPagination>;
  meta?: { pagination?: Partial<ConfigurationPagination> };
}): ConfigurationListResult {
  const rawData = payload.data;
  const data = Array.isArray(rawData)
    ? rawData
    : Array.isArray((rawData as { items?: unknown[] })?.items)
      ? ((rawData as { items: unknown[] }).items)
      : [];
  const paginationSource = payload.pagination ?? payload.meta?.pagination ?? (rawData as { pagination?: Partial<ConfigurationPagination> })?.pagination;

  return {
    data: data as ConfigurationRecord[],
    pagination: {
      page: paginationSource?.page ?? 1,
      pageSize: paginationSource?.pageSize ?? 10,
      totalRecords: paginationSource?.totalRecords ?? data.length,
      totalPages: paginationSource?.totalPages ?? 1,
    },
  };
}

export async function listConfigurationRecords(module: ConfigurationModuleDefinition, query: ConfigurationListQuery) {
  const response = await fetch(`${module.apiPath}?${buildQuery(query)}`, {
    credentials: "include",
  });
  const payload = await parseResponse<{
    data?: unknown;
    pagination?: Partial<ConfigurationPagination>;
    meta?: { pagination?: Partial<ConfigurationPagination> };
  }>(response);

  return normalizeList(payload);
}

export async function createConfigurationRecord(module: ConfigurationModuleDefinition, values: Record<string, unknown>) {
  const response = await fetch(module.apiPath, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(values),
  });
  const payload = await parseResponse<{ data?: ConfigurationRecord }>(response);

  return payload.data;
}

export async function updateConfigurationRecord(module: ConfigurationModuleDefinition, id: string, values: Record<string, unknown>) {
  const response = await fetch(`${module.apiPath}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(values),
  });
  const payload = await parseResponse<{ data?: ConfigurationRecord }>(response);

  return payload.data;
}

export async function deleteConfigurationRecord(module: ConfigurationModuleDefinition, id: string) {
  const response = await fetch(`${module.apiPath}/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (response.status === 204) {
    return;
  }

  await parseResponse(response);
}

export async function bulkConfigurationAction(module: ConfigurationModuleDefinition, ids: string[], action: string) {
  const response = await fetch(`${module.apiPath}/bulk`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ ids, action }),
  });

  await parseResponse(response);
}
