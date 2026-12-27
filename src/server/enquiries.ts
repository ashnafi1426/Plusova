import crypto from "crypto";
import type { EnquiryStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { EnquiryCreateInput, EnquiryUpdateInput } from "@/validation/enquiry";

function hashIpWithDailySalt(ip: string): string {
  const daySalt = new Date().toISOString().slice(0, 10);
  const secret = process.env.AUTH_SECRET ?? "key-digital-salt";
  return crypto.createHash("sha256").update(`${ip}:${daySalt}:${secret}`).digest("hex");
}

export async function createEnquiry(
  input: EnquiryCreateInput,
  ip: string,
  userAgent?: string | null
) {
  const ipHash = hashIpWithDailySalt(ip);
  // The form may be older than the service list; never lose a lead over that.
  const service = input.serviceId
    ? await prisma.service.findUnique({ where: { id: input.serviceId }, select: { id: true } })
    : null;

  return prisma.enquiry.create({
    data: {
      name: input.name,
      phone: input.phone,
      email: input.email ?? null,
      serviceId: service?.id ?? null,
      budgetRange: input.budgetRange ?? null,
      message: input.message,
      sourcePage: input.sourcePage,
      ipHash,
      userAgent: userAgent ? userAgent.slice(0, 300) : null,
      status: "NEW",
    },
    include: {
      service: { select: { id: true, name: true } },
    },
  });
}

export interface ListEnquiriesOptions {
  status?: EnquiryStatus;
  search?: string;
  page?: number;
  pageSize?: number;
}

export async function listEnquiries(options: ListEnquiriesOptions = {}) {
  const { status, search, page = 1, pageSize = 20 } = options;
  const safePage = Math.max(1, page);
  const safeSize = Math.min(100, Math.max(1, pageSize));

  const where: Prisma.EnquiryWhereInput = {
    ...(status ? { status } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { phone: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
            { message: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.enquiry.findMany({
      where,
      include: {
        service: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (safePage - 1) * safeSize,
      take: safeSize,
    }),
    prisma.enquiry.count({ where }),
  ]);

  return {
    items,
    total,
    page: safePage,
    pageSize: safeSize,
    totalPages: Math.max(1, Math.ceil(total / safeSize)),
  };
}

export async function getEnquiry(id: string) {
  return prisma.enquiry.findUnique({
    where: { id },
    include: {
      service: { select: { id: true, name: true } },
    },
  });
}

export async function updateEnquiry(id: string, input: EnquiryUpdateInput) {
  const existing = await prisma.enquiry.findUnique({
    where: { id },
    select: { id: true, status: true, contactedAt: true },
  });

  if (!existing) return null;

  const shouldSetContactedAt =
    input.status === "CONTACTED" && existing.contactedAt === null;

  return prisma.enquiry.update({
    where: { id },
    data: {
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.notes !== undefined ? { notes: input.notes } : {}),
      ...(shouldSetContactedAt ? { contactedAt: new Date() } : {}),
    },
    include: {
      service: { select: { id: true, name: true } },
    },
  });
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const existing = await prisma.enquiry.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return false;

  await prisma.enquiry.delete({ where: { id } });
  return true;
}

export async function exportEnquiries(filters: { status?: EnquiryStatus; search?: string } = {}) {
  const { status, search } = filters;
  const where: Prisma.EnquiryWhereInput = {
    ...(status ? { status } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { phone: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
            { message: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const rows = await prisma.enquiry.findMany({
    where,
    include: {
      service: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    serviceName: row.service?.name ?? null,
    budgetRange: row.budgetRange,
    message: row.message,
    sourcePage: row.sourcePage,
    status: row.status,
    notes: row.notes,
    contactedAt: row.contactedAt,
    createdAt: row.createdAt,
  }));
}
