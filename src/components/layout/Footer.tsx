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
    <footer className="border-t border-ink-200 bg-white text-ink-700">
      <div className="mx-auto w-full max-w-container px-4 py-12 sm:px-6 lg:pt-[100px] lg:pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              aria-label={settings.companyName}
              className="inline-flex min-h-[44px] items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-4 text-small text-ink-700">{settings.aboutShort}</p>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Key Digital Marketing on Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-ink-200 text-ink-900 transition-colors hover:border-gold-500 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
                </svg>
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Key Digital Marketing on TikTok"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-ink-200 text-ink-900 transition-colors hover:border-gold-500 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.6 7.5a4.8 4.8 0 0 1-3.1-1.1v6.9a5.3 5.3 0 1 1-4.6-5.2v2.7a2.6 2.6 0 1 0 1.9 2.5V2h2.7a4.8 4.8 0 0 0 3.1 2.8v2.7z" />
                </svg>
              </a>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Key Digital Marketing on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-ink-200 text-ink-900 transition-colors hover:border-gold-500 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm8.4 2H7.8A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-2.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Company */}
          <div>
            <h3 className="font-heading text-lg font-bold text-ink-900">
              Company
            </h3>
            <ul className="mt-4 space-y-1">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-small text-ink-700 transition-colors hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-heading text-lg font-bold text-ink-900">
              Services
            </h3>
            <ul className="mt-4 space-y-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center text-small text-ink-700 transition-colors hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="col-span-2 border-t border-ink-200 pt-6 md:col-span-1 md:border-t-0 md:pt-0">
            <h3 className="font-heading text-lg font-bold text-ink-900">
              Contact
            </h3>
            <ul className="mt-4 space-y-1 text-small text-ink-700">
              <li>
                <a
                  href={`tel:${settings.phonePrimary.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] items-center gap-2 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                  {settings.phonePrimary}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.phoneSecondary.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] items-center gap-2 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                  {settings.phoneSecondary}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 break-all hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2 pt-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-ink-200 pt-6 text-center text-small text-ink-700 sm:mt-12 sm:flex-row sm:pt-8 sm:text-left">
          <p>
            © {currentYear} {settings.companyName}. All rights reserved.
          </p>
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-gold-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
