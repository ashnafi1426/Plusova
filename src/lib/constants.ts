export const BUDGET_RANGES = [
  "Under 25,000 ETB",
  "25,000 - 50,000 ETB",
  "50,000 - 100,000 ETB",
  "100,000+ ETB",
  "Not sure yet",
] as const;

export const ALLOWED_UPLOAD_FOLDERS = [
  "projects",
  "team",
  "testimonials",
  "site",
] as const;

export type UploadFolder = (typeof ALLOWED_UPLOAD_FOLDERS)[number];

export const MAX_PROJECT_RESULTS = 4;
