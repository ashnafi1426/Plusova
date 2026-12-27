export type UserRole = "OWNER" | "EDITOR";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProofStat {
  label: string;
  value: string;
  suffix: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: {
    message: string;
    fieldErrors?: Record<string, string[]>;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;
