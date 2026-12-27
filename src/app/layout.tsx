import type { Metadata } from "next";
import localFont from "next/font/local";
import { ToastProvider } from "@/components/ui/toast";
import { DEFAULT_SEO_KEYWORDS } from "@/lib/seo";
import "./globals.css";

// Stored in the project so builds never depend on reaching Google Fonts.
const mulish = localFont({
  src: "../fonts/mulish-latin.woff2",
  weight: "400 900",
  variable: "--font-mulish",
  display: "swap",
});

const roboto = localFont({
  src: "../fonts/roboto-latin.woff2",
  weight: "300 700",
  variable: "--font-roboto",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Key Digital Marketing | Digital Marketing Agency in Ethiopia",
    template: "%s | Key Digital Marketing",
  },
  description:
    "Key Digital Marketing helps brands in Ethiopia grow with high-converting vertical video, social media, and performance marketing.",
  keywords: DEFAULT_SEO_KEYWORDS,
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
  icons: {
    icon: [{ url: "/brand/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/brand/icon.svg"],
    apple: ["/brand/icon.svg"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Key Digital Marketing",
    images: [{ url: "/brand/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mulish.variable} ${roboto.variable}`}>
      <body className="min-h-screen bg-white font-sans text-ink-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-pill focus:bg-gold-500 focus:px-5 focus:py-2 focus:text-small focus:font-bold focus:text-ink-900 focus:shadow-soft focus:outline-none focus:ring-2 focus:ring-ink-900"
        >
          Skip to content
        </a>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
