import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function NotFound() {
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
      <p className="text-small font-bold uppercase tracking-wider text-ink-500">
        Error 404
      </p>
      <h1 className="mt-2 text-h1 text-ink-900">Page not found</h1>
      <p className="mt-3 max-w-md text-body text-ink-700">
        Sorry, we could not find the page you were looking for. It may have moved or been removed.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="primary" size="md">
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="secondary" size="md">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </main>
  );
}
