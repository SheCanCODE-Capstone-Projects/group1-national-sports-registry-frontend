import type { ApiErrorResponse, ApiRequestOptions } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error(
      "API base URL is missing. Configure NEXT_PUBLIC_API_BASE_URL."
    );
  }

  const baseUrl = API_BASE_URL.replace(/\/+$/, "");
  const endpoint = path.replace(/^\/+/, "");
  const url = `${baseUrl}/${endpoint}`;

  const headers = new Headers(options.headers);

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  const response = await fetch(url, {
    ...options,
    cache: options.cache ?? "no-store",
    headers,
  });

  const responseText = await response.text();
  const contentType = response.headers.get("content-type");
  const isJson = contentType?.includes("application/json");

  let data: unknown = responseText;

  if (responseText && isJson) {
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new ApiError(
        "The server returned an invalid JSON response.",
        response.status
      );
    }
  }

  if (!response.ok) {
    const errorData =
      typeof data === "object" && data !== null
        ? (data as ApiErrorResponse)
        : undefined;

    throw new ApiError(
      errorData?.message ??
        errorData?.error ??
        `Request failed with status ${response.status}`,
      response.status,
      errorData?.details
    );
  }

  return data as T;
}
