import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import type { ApiError, ApiSuccess } from "@/types";

export function ok<T>(
  data: T,
  status = 200,
  headers?: HeadersInit
): NextResponse<ApiSuccess<T>> {
  return NextResponse.json({ success: true, data }, { status, headers });
}

export function fail(
  message: string,
  status = 400,
  fieldErrors?: Record<string, string[]>,
  headers?: HeadersInit
): NextResponse<ApiError> {
  return NextResponse.json(
    {
      success: false,
      error: fieldErrors ? { message, fieldErrors } : { message },
    },
    { status, headers }
  );
}

export function zodFail(error: ZodError, message = "Validation failed"): NextResponse<ApiError> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_root";
    if (!fieldErrors[key]) {
      fieldErrors[key] = [];
    }
    fieldErrors[key].push(issue.message);
  }
  return fail(message, 400, fieldErrors);
}
