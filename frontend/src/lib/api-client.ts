type NextFetchOptions = {
  revalidate?: number | false;
  tags?: string[];
};

type ApiFetchOptions = RequestInit & {
  next?: NextFetchOptions;
};

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

export class ApiError extends Error {
  status: number;
  payload: unknown;

  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (typeof window === "undefined" ? "http://localhost:8080" : "");

function buildApiUrl(path: string | URL) {
  if (path instanceof URL) {
    return path;
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  const baseUrl = API_URL.replace(/\/$/, "");
  const endpoint = path.startsWith("/") ? path : `/${path}`;

  if (!baseUrl) {
    return endpoint;
  }

  return `${baseUrl}${endpoint}`;
}

async function getClientToken() {
  if (typeof window === "undefined") {
    return null;
  }

  const { useAuthStore } = await import("@/stores/auth-store");

  return useAuthStore.getState().token;
}

async function handleUnauthorized() {
  if (typeof window === "undefined") {
    return;
  }

  const { useAuthStore } = await import("@/stores/auth-store");

  useAuthStore.getState().logout();

  if (window.location.pathname !== "/login") {
    window.location.assign("/login");
  }
}

async function readErrorPayload(response: Response) {
  const contentType = response.headers.get("content-type");

  if (contentType?.includes("application/json")) {
    return response.json().catch(() => null);
  }

  return response.text().catch(() => null);
}

function getErrorMessage(payload: unknown, fallback: string) {
  if (
    payload &&
    typeof payload === "object" &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message;
  }

  return fallback;
}

export async function apiFetch(
  path: string | URL,
  options: ApiFetchOptions = {},
) {
  const headers = new Headers(options.headers);
  const token = await getClientToken();

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(buildApiUrl(path), {
    ...options,
    headers,
  });

  if (response.status === 401) {
    await handleUnauthorized();
  }

  if (!response.ok) {
    const payload = await readErrorPayload(response);
    const message = getErrorMessage(payload, "Yêu cầu API không thành công.");

    throw new ApiError(message, response.status, payload);
  }

  return response;
}
