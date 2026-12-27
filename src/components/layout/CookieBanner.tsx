"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const CONSENT_COOKIE = "kd_cookie_consent";
const MAX_AGE_SECONDS = 180 * 24 * 60 * 60; // 180 days

function getConsentCookie(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${CONSENT_COOKIE}=`));
  return match ? decodeURIComponent(match.split("=")[1] ?? "") : null;
}

function setConsentCookie(value: "accepted" | "declined"): void {
  document.cookie = `${CONSENT_COOKIE}=${value}; max-age=${MAX_AGE_SECONDS}; path=/; SameSite=Lax`;
}

export function CookieBanner() {
  const [consent, setConsent] = useState<"accepted" | "declined" | "pending" | null>(null);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    const existing = getConsentCookie();
    if (existing === "accepted" || existing === "declined") {
      setConsent(existing);
    } else {
      setConsent("pending");
    }
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    setConsentCookie(choice);
    setConsent(choice);
  };

  const shouldLoadGa =
    consent === "accepted" && Boolean(gaId) && gaId !== "G-XXXXXXXXXX";

  return (
    <>
      {shouldLoadGa ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      ) : null}

      {consent === "pending" ? (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl rounded-card border border-ink-200 bg-white p-4 shadow-soft sm:left-6 sm:right-auto"
        >
          <p className="text-small text-ink-700">
            We use cookies to understand site traffic and improve your experience.{" "}
            <Link
              href="/privacy"
              className="font-semibold text-ink-900 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              Privacy policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => handleChoice("accepted")}
            >
              Accept
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => handleChoice("declined")}
            >
              Decline
            </Button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
