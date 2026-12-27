export interface ApiErrorBody {
  message?: string;
  fieldErrors?: Record<string, string[]>;
}

/** Turns an API error into a toast that says which fields to fix. */
export function describeApiError(
  error: ApiErrorBody | undefined,
  fallback: string
): { title: string; description?: string } {
  const details = Object.entries(error?.fieldErrors ?? {}).map(
    ([field, messages]) => `${field}: ${messages[0] ?? "is not valid"}`
  );
  return {
    title: error?.message ?? fallback,
    ...(details.length > 0 ? { description: details.join(" · ") } : {}),
  };
}
