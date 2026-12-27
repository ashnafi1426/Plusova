import type { EnquiryStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface DashboardStats {
  enquiriesThisWeek: number;
  enquiriesThisMonth: number;
  enquiriesByStatus: Record<EnquiryStatus, number>;
  conversionRate: number;
  enquiriesPerDay30d: Array<{ date: string; count: number }>;
  publishedProjectCount: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(now.getDate() - 7);

  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(now.getDate() - 29);
  thirtyDaysAgo.setHours(0, 0, 0, 0);

  const [
    enquiriesThisWeek,
    enquiriesThisMonth,
    groupedStatuses,
    recentEnquiries,
    publishedProjectCount,
  ] = await Promise.all([
    prisma.enquiry.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.enquiry.count({ where: { createdAt: { gte: monthStart } } }),
    prisma.enquiry.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.enquiry.findMany({
      where: { createdAt: { gte: thirtyDaysAgo } },
      select: { createdAt: true },
    }),
    prisma.project.count({
      where: { isPublished: true, clientPermission: true },
    }),
  ]);

  const enquiriesByStatus: Record<EnquiryStatus, number> = {
    NEW: 0,
    CONTACTED: 0,
    WON: 0,
    LOST: 0,
  };

  let totalEnquiries = 0;
  for (const row of groupedStatuses) {
    enquiriesByStatus[row.status] = row._count._all;
    totalEnquiries += row._count._all;
  }

  const conversionRate =
    totalEnquiries > 0
      ? Number((enquiriesByStatus.WON / totalEnquiries).toFixed(4))
      : 0;

  const dayCounts = new Map<string, number>();
  for (let i = 0; i < 30; i += 1) {
    const d = new Date(thirtyDaysAgo);
    d.setDate(thirtyDaysAgo.getDate() + i);
    dayCounts.set(d.toISOString().slice(0, 10), 0);
  }

  for (const e of recentEnquiries) {
    const key = e.createdAt.toISOString().slice(0, 10);
    if (dayCounts.has(key)) {
      dayCounts.set(key, (dayCounts.get(key) ?? 0) + 1);
    }
  }

  const enquiriesPerDay30d = Array.from(dayCounts.entries()).map(([date, count]) => ({
    date,
    count,
  }));

  return {
    enquiriesThisWeek,
    enquiriesThisMonth,
    enquiriesByStatus,
    conversionRate,
    enquiriesPerDay30d,
    publishedProjectCount,
  };
}
