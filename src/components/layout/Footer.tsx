import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";

export interface FooterSettings {
  companyName: string;
  aboutShort: string;
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  address: string;
  facebookUrl: string;
  tiktokUrl: string;
  instagramUrl: string;
}

export interface FooterService {
  slug: string;
  name: string;
}

interface FooterProps {
  settings: FooterSettings;
  services: FooterService[];
}

const COMPANY_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export function Footer({ settings, services }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink-900 text-ink-200">
      <div className="mx-auto w-full max-w-container px-4 py-10 sm:px-6 sm:py-12 lg:pb-10 lg:pt-[100px]">
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 min-[360px]:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand column */}
          <div className="min-w-0 min-[360px]:col-span-2 md:col-span-1">
            <Link
              href="/"
              aria-label={settings.companyName}
              className="inline-flex min-h-[44px] items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-3 max-w-md text-small leading-relaxed text-ink-200">
              {settings.aboutShort}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Plusova Media Solution on YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-white/20 text-white transition-colors hover:border-gold-500 hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Plusova Media Solution on TikTok"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-white/20 text-white transition-colors hover:border-gold-500 hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.6 7.5a4.8 4.8 0 0 1-3.1-1.1v6.9a5.3 5.3 0 1 1-4.6-5.2v2.7a2.6 2.6 0 1 0 1.9 2.5V2h2.7a4.8 4.8 0 0 0 3.1 2.8v2.7z" />
                </svg>
              </a>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Plusova Media Solution on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-white/20 text-white transition-colors hover:border-gold-500 hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm8.4 2H7.8A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-2.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Company */}
          <div className="min-w-0">
            <h3 className="font-heading text-base font-bold text-white sm:text-lg">
              Company
            </h3>
            <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-1">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center py-1 text-small leading-snug text-ink-200 transition-colors hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="min-w-0">
            <h3 className="font-heading text-base font-bold text-white sm:text-lg">
              Services
            </h3>
            <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center py-1 text-small leading-snug text-ink-200 transition-colors hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="min-w-0 border-t border-white/15 pt-6 min-[360px]:col-span-2 md:col-span-1 md:border-t-0 md:pt-0">
            <h3 className="font-heading text-base font-bold text-white sm:text-lg">
              Contact
            </h3>
            <ul className="mt-3 space-y-1 text-small text-ink-200 sm:mt-4">
              <li>
                <a
                  href={`tel:${settings.phonePrimary.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{settings.phonePrimary}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.phoneSecondary.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{settings.phoneSecondary}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 break-all transition-colors hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span className="break-words">{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-center text-small text-ink-200 sm:mt-12 sm:flex-row sm:pt-8 sm:text-left">
          <p>
            © {currentYear} {settings.companyName}. All rights reserved.
          </p>
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center underline-offset-4 transition-colors hover:text-gold-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
