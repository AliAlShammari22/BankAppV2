/**
 * API Client Module
 *
 * Centralized HTTP client for making authenticated API requests
 * Automatically handles auth tokens, error parsing, and JSON responses
 */

import { getApiBaseUrl } from "../../lib/config";
import { getToken } from "../../lib/secure-storage";

/**
 * Extended request options for API calls
 */
interface RequestOptions extends RequestInit {
  path: string; // API endpoint path
  query?: Record<string, string | number | boolean | undefined>; // URL query parameters
  auth?: boolean; // Whether to include auth token (default: true)
}

/**
 * Builds a complete URL with base, path, and query parameters
 *
 * @param path - API endpoint path
 * @param query - Optional query parameters object
 * @returns Complete URL string
 */
function buildUrl(path: string, query?: RequestOptions["query"]): string {
  const base = getApiBaseUrl();
  // Ensure single slash between base and path
  const url = new URL(`${base}${path.startsWith("/") ? "" : "/"}${path}`);

  // Add query parameters to URL
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined) return; // Skip undefined values
      url.searchParams.append(key, String(value));
    });
  }

  return url.toString();
}

/**
 * Makes an authenticated API request with automatic error handling
 *
 * Features:
 * - Automatically includes auth token from secure storage
 * - Parses JSON responses
 * - Extracts error messages from various API error formats
 * - Type-safe response via generics
 *
 * @param options - Request configuration
 * @returns Promise resolving to typed response data
 * @throws Error with user-friendly message if request fails
 *
 * @example
 * ```ts
 * const user = await apiRequest<User>({
 *   path: '/auth/me',
 *   method: 'GET'
 * });
 * ```
 */
export async function apiRequest<T>(options: RequestOptions): Promise<T> {
  const { path, query, auth = true, headers, ...rest } = options;
  const url = buildUrl(path, query);

  // Get auth token if needed
  const token = auth ? await getToken() : null;

  // Merge headers with defaults and auth token
  const mergedHeaders: HeadersInit = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  // Make the HTTP request
  const response = await fetch(url, {
    method: "GET", // Default method
    ...rest,
    headers: mergedHeaders,
  });

  // Parse response text (may not be valid JSON)
  const text = await response.text();
  let json: any = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    // Response wasn't JSON, keep as null
    json = null;
  }

  // Handle error responses
  if (!response.ok) {
    // Try to extract error message from various API formats:
    // - json.error
    // - json.message
    // - json.errors[0]
    // - json itself if string
    const apiMessage =
      (json &&
        (json.error ||
          json.message ||
          (Array.isArray(json.errors) && json.errors[0]) ||
          (typeof json === "string" && json))) ||
      null;

    // Fall back to generic error message with status code
    const message = apiMessage || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return json as T;
}


