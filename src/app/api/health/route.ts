import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(): Promise<NextResponse> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: "ok", db: true }, { status: 200 });
  } catch (error) {
    console.error("Healthcheck DB error:", error);
    return NextResponse.json({ status: "error", db: false }, { status: 503 });
  }
}
