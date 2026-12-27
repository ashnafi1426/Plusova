"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/brand-logo";
import { MobileMenu, type NavItem } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

interface HeaderProps {
  phonePrimary: string;
  onMobileMenuChange?: (open: boolean) => void;
}

export function Header({ phonePrimary, onMobileMenuChange }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      NAV_ITEMS.forEach((item) => {
        if (item.href !== pathname) {
          router.prefetch(item.href);
        }
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [pathname, router]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const setMenuState = (open: boolean) => {
    setMobileOpen(open);
    onMobileMenuChange?.(open);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full bg-white text-ink-900 transition-shadow duration-200",
          scrolled && "shadow-soft"
        )}
      >
        <div className="mx-auto flex h-20 w-full max-w-container items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            aria-label="Key Digital Marketing Home"
            className="inline-flex min-h-[44px] items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <BrandLogo variant="dark" />
          </Link>

          <nav aria-label="Main navigation" className="ml-auto mr-6 hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  onMouseEnter={() => router.prefetch(item.href)}
                  onFocus={() => router.prefetch(item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded px-3 text-small font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                    isActive
                      ? "text-ink-900 underline decoration-gold-500 decoration-2 underline-offset-8"
                      : "text-ink-900 hover:text-gold-700"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${phonePrimary.replace(/\s+/g, "")}`}
              className="mr-3 hidden min-h-[44px] items-center text-small font-semibold text-ink-900 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 xl:inline-flex"
            >
              {phonePrimary}
            </a>
            <Button asChild variant="secondary" size="md" className="h-11 rounded-[10px] border-2 border-ink-900 bg-transparent px-3 hover:bg-ink-900 min-[360px]:px-4 hover:text-white sm:px-6">
              <Link
                href="/contact"
                prefetch
                onMouseEnter={() => router.prefetch("/contact")}
                onFocus={() => router.prefetch("/contact")}
              >
                Get a quote
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => setMenuState(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-pill text-ink-900 transition-colors hover:bg-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 lg:hidden"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMenuState(false)}
        navItems={NAV_ITEMS}
        phonePrimary={phonePrimary}
      />
    </>
  );
}
