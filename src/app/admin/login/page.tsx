"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { loginSchema, type LoginInput } from "@/validation/auth";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/admin";
  const [authError, setAuthError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const busy = isSubmitting || redirecting;

  const onSubmit = async (values: LoginInput) => {
    setAuthError(null);
    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (!result || result.error) {
      setAuthError(
        result?.code === "rate_limited"
          ? "Too many login attempts. Please try again in 15 minutes."
          : !result?.error || result.error === "CredentialsSignin"
            ? "Invalid email or password, or account is inactive."
            : "Could not sign in. Please try again."
      );
      return;
    }

    setRedirecting(true);
    router.push(callbackUrl.startsWith("/admin") ? callbackUrl : "/admin");
    router.refresh();
  };

  return (
    <Card className="w-full max-w-md rounded-2xl border-ink-200/80 shadow-soft">
      <CardHeader className="text-center">
        <div className="mx-auto mb-3 flex justify-center">
          <BrandLogo variant="dark" />
        </div>
        <CardTitle>Admin Sign In</CardTitle>
        <CardDescription>
          Sign in with your Plusova Media Solution team account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <Label htmlFor="admin-email">Email</Label>
            <Input
              id="admin-email"
              type="email"
              autoComplete="email"
              placeholder="owner@plusova.com"
              className="mt-1.5"
              {...register("email")}
            />
            {errors.email ? (
              <p className="mt-1 text-small text-danger">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <Label htmlFor="admin-password">Password</Label>
            <Input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className="mt-1.5"
              {...register("password")}
            />
            {errors.password ? (
              <p className="mt-1 text-small text-danger">{errors.password.message}</p>
            ) : null}
          </div>

          {authError ? (
            <div
              role="alert"
              className="rounded-card border border-danger/30 bg-danger-light p-3 text-small font-medium text-danger"
            >
              {authError}
            </div>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={busy}
            className="w-full"
          >
            {busy ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {redirecting ? "Opening dashboard..." : "Signing in..."}
              </span>
            ) : (
              "Sign in"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center text-small font-semibold text-ink-700 hover:text-ink-900 hover:underline"
          >
            Back to public website
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink-50 px-4 py-12">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-2xl border border-ink-200/70 bg-white p-6 shadow-xs space-y-4">
            <Skeleton className="mx-auto h-11 w-40" />
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-12 w-full rounded-pill" />
          </div>
        }
      >
        <AdminLoginForm />
      </Suspense>
    </main>
  );
}