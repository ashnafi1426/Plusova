import { cache } from "react";
import { redirect } from "next/navigation";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { authConfig } from "@/lib/auth.config";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";
import { getActiveUser } from "@/server/users";
import { loginSchema } from "@/validation/auth";
import type { UserRole } from "@/types";

class LoginRateLimitError extends CredentialsSignin {
  override code = "rate_limited";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;

        const rateLimit = await checkRateLimit("login", email);
        if (!rateLimit.success) {
          throw new LoginRateLimitError();
        }

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user || !user.isActive) {
          return null;
        }

        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) {
          return null;
        }

        // Only failed attempts should count towards the block.
        await resetRateLimit("login", email);

        await prisma.user.update({
          where: { id: user.id },
          data: { lastLoginAt: new Date() },
        });

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role as UserRole,
        };
      },
    }),
  ],
});

export type AuthSessionResult =
  | { authorized: true; userId: string; role: UserRole }
  | { authorized: false; status: 401 | 403; message: string };

/**
 * The signed-in user as stored in the database right now. The session token alone
 * is not enough: it stays valid for hours after an account is deactivated or demoted.
 */
export const getCurrentUser = cache(async () => {
  const session = await auth();
  if (!session?.user?.id) return null;
  return getActiveUser(session.user.id);
});

/** Guard for API routes. */
export async function requireAuth(requiredRole?: UserRole): Promise<AuthSessionResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { authorized: false, status: 401, message: "Unauthorized" };
  }
  if (requiredRole && user.role !== requiredRole) {
    return { authorized: false, status: 403, message: "Forbidden: owner access required" };
  }
  return { authorized: true, userId: user.id, role: user.role };
}

/** Guard for admin pages: redirects instead of returning an error. */
export async function requirePageUser(requiredRole?: UserRole) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  if (requiredRole && user.role !== requiredRole) redirect("/admin");
  return user;
}
