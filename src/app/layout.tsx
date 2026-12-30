import { Suspense } from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast";
import { NavigationProgress } from "@/components/ui/navigation-progress";
import { DEFAULT_SEO_KEYWORDS } from "@/lib/seo";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Plusova Media Solution | Websites, Branding & Digital Marketing in Ethiopia",
    template: "%s | Plusova Media Solution",
  },
  description:
    "Plusova Media Solution helps Ethiopian businesses grow with modern websites, branding, digital marketing, and business training.",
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
    siteName: "Plusova Media Solution",
    images: [{ url: "/brand/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="min-h-screen bg-white font-sans text-ink-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-pill focus:bg-gold-500 focus:px-5 focus:py-2 focus:text-small focus:font-bold focus:text-ink-900 focus:shadow-soft focus:outline-none focus:ring-2 focus:ring-ink-900"
        >
          Skip to content
        </a>
        <ToastProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
