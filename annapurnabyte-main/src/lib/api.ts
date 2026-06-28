// Shared fetch wrapper for the FastAPI backend.
//
// Auth is cookie-based (httpOnly access_token / refresh_token set by the
// server on login), so every request needs credentials: "include" - this
// is the one thing that's easy to forget and silently breaks auth, so it
// lives here once instead of being repeated at every call site.

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const doFetch = () =>
    fetch(`${API_URL}${path}`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

  let response = await doFetch();

  // Access token expires every 30 min by design. If we get a 401 on an
  // admin route, try a silent refresh once (using the longer-lived
  // refresh_token cookie) and retry the original request before giving
  // up - this is what keeps an admin from being booted out mid-edit.
  if (response.status === 401 && path !== "/api/admin/auth/refresh" && path !== "/api/admin/auth/login") {
    const refreshed = await fetch(`${API_URL}/api/admin/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    if (refreshed.ok) {
      response = await doFetch();
    }
  }

  // 204 No Content (e.g. DELETE) has no body to parse.
  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  let data: unknown;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { detail: "Invalid server response" };
  }

  if (!response.ok) {
    const detail =
      (data as { detail?: string })?.detail || `Server error: ${response.status}`;
    throw new ApiError(detail, response.status);
  }

  return data as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path, { method: "GET" }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "PUT", body: JSON.stringify(body) }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "PATCH", body: JSON.stringify(body) }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};
