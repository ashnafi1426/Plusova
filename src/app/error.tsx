"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-16 text-center"
    >
      <Image
        src="/brand/icon.svg"
        alt="Plusova Media Solution"
        width={56}
        height={56}
        className="mb-6 h-14 w-14"
      />
      <h1 className="text-h1 text-ink-900">Something went wrong</h1>
      <p className="mt-3 max-w-md text-body text-ink-700">
        An unexpected error occurred. Please try again or reach out to our team directly.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button type="button" variant="primary" size="md" onClick={reset}>
          Try again
        </Button>
        <Button asChild variant="secondary" size="md">
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="ghost" size="md">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </main>
  );
}
