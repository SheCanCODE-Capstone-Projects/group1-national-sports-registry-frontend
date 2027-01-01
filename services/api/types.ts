/**
 * Shared API types.
 *
 * These are generic frontend types, not backend data models.
 * Feature-specific request and response types will be added
 * after the backend team provides the agreed API contract.
 */

export type ApiErrorResponse = {
  message?: string;
  error?: string;
  details?: unknown;
};

export type ApiRequestOptions = Omit<RequestInit, "cache"> & {
  cache?: RequestCache;
};
