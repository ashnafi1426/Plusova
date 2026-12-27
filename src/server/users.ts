import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import type { UserCreateInput, UserUpdateInput } from "@/validation/user";

const safeUserSelect = {
  id: true,
  email: true,
  name: true,
  role: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function getActiveUser(id: string) {
  return prisma.user.findFirst({
    where: { id, isActive: true },
    select: { id: true, email: true, name: true, role: true },
  });
}

export async function listUsers() {
  return prisma.user.findMany({
    select: safeUserSelect,
    orderBy: [{ role: "asc" }, { createdAt: "asc" }],
  });
}

export async function createUser(input: UserCreateInput) {
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true },
  });

  if (existing) {
    throw new Error("A user with this email already exists");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);

  return prisma.user.create({
    data: {
      email: input.email,
      name: input.name,
      passwordHash,
      role: input.role,
      isActive: true,
    },
    select: safeUserSelect,
  });
}

async function assertNotLastActiveOwner(userId: string): Promise<void> {
  const target = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, role: true, isActive: true },
  });

  if (!target || target.role !== "OWNER" || !target.isActive) {
    return;
  }

  const activeOwnerCount = await prisma.user.count({
    where: { role: "OWNER", isActive: true },
  });

  if (activeOwnerCount <= 1) {
    throw new Error("Cannot deactivate or demote the last active OWNER");
  }
}

export async function updateUser(id: string, input: UserUpdateInput) {
  const existing = await prisma.user.findUnique({
    where: { id },
    select: { id: true, role: true, isActive: true },
  });

  if (!existing) return null;

  const isDemoting = input.role !== undefined && input.role !== "OWNER";
  const isDeactivating = input.isActive === false;

  if (isDemoting || isDeactivating) {
    await assertNotLastActiveOwner(id);
  }

  const passwordHash = input.password ? await bcrypt.hash(input.password, 12) : undefined;

  return prisma.user.update({
    where: { id },
    data: {
      ...(passwordHash ? { passwordHash } : {}),
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.role !== undefined ? { role: input.role } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
    },
    select: safeUserSelect,
  });
}

export async function deactivateUser(id: string) {
  const existing = await prisma.user.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) return null;

  await assertNotLastActiveOwner(id);

  return prisma.user.update({
    where: { id },
    data: { isActive: false },
    select: safeUserSelect,
  });
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, passwordHash: true },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const matches = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!matches) {
    throw new Error("Current password is incorrect");
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash },
  });
}
