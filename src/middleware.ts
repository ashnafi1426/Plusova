import NextAuth from "next-auth";
import { NextResponse, type NextRequest } from "next/server";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);

const isDev = process.env.NODE_ENV !== "production";

const CSP_HEADER = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com https://media.base44.com https://www.google-analytics.com",
  "media-src 'self' blob: https://res.cloudinary.com https://media.base44.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://res.cloudinary.com https://api.cloudinary.com https://www.google-analytics.com https://challenges.cloudflare.com",
  "frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

function applySecurityHeaders(res: NextResponse, pathname: string): NextResponse {
  res.headers.set("Content-Security-Policy", CSP_HEADER);
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  if (process.env.NODE_ENV === "production") {
    res.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains; preload"
    );
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return res;
}

const authMiddleware = auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = Boolean(req.auth?.user);

  const isAdminApi = pathname.startsWith("/api/admin") || pathname === "/api/upload/sign";
  const isAdminPage = pathname.startsWith("/admin") && pathname !== "/admin/login";

  if (isAdminApi && !isLoggedIn) {
    const res = NextResponse.json(
      { success: false, error: { message: "Unauthorized" } },
      { status: 401 }
    );
    return applySecurityHeaders(res, pathname);
  }

  if (isAdminPage && !isLoggedIn) {
    const loginUrl = new URL("/admin/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    const res = NextResponse.redirect(loginUrl);
    return applySecurityHeaders(res, pathname);
  }

  return applySecurityHeaders(NextResponse.next(), pathname);
});

export default async function middleware(req: NextRequest, ctx: unknown) {
  const { pathname } = req.nextUrl;
  const needsAuth =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api/admin") ||
    pathname === "/api/upload/sign";

  if (!needsAuth) {
    return applySecurityHeaders(NextResponse.next(), pathname);
  }

  const res = await (authMiddleware as unknown as (r: NextRequest, c: unknown) => Promise<Response>)(
    req,
    ctx
  );
  // Auth.js re-issues the session cookie on every request. A prefetch that finishes
  // after "Sign out" would then sign the user back in, so keep the original cookie.
  res.headers.delete("set-cookie");
  return res;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|sitemap.xml|robots.txt|api/upload/local|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|mov|webm|woff2)$).*)",
  ],
};

// Keep NextRequest import used for type clarity if extended
export type MiddlewareRequest = NextRequest;
