function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  let str = String(value);
  // Visitors control most cells, and spreadsheets run cells that start like a formula.
  // Plain phone numbers such as +251911223344 are safe and stay readable.
  if (/^[=+\-@\t\r]/.test(str) && !/^\+?[\d\s]+$/.test(str)) {
    str = `'${str}`;
  }
  const needsQuotes = /[",\r\n]/.test(str);
  const escaped = str.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

export interface EnquiryCsvRow {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  serviceName: string | null;
  budgetRange: string | null;
  message: string;
  sourcePage: string;
  status: string;
  notes: string | null;
  contactedAt: Date | string | null;
  createdAt: Date | string;
}

const HEADERS: (keyof EnquiryCsvRow)[] = [
  "id",
  "name",
  "phone",
  "email",
  "serviceName",
  "budgetRange",
  "message",
  "sourcePage",
  "status",
  "notes",
  "contactedAt",
  "createdAt",
];

export function enquiriesToCsv(rows: EnquiryCsvRow[]): string {
  const headerLine = HEADERS.join(",");
  const lines = rows.map((row) =>
    HEADERS.map((key) => {
      const val = row[key];
      if (val instanceof Date) {
        return escapeCsvCell(val.toISOString());
      }
      return escapeCsvCell(val);
    }).join(",")
  );
  return [headerLine, ...lines].join("\r\n");
}
