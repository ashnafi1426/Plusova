"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  navItems: readonly NavItem[];
  phonePrimary: string;
}

export function MobileMenu({
  open,
  onClose,
  navItems,
  phonePrimary,
}: MobileMenuProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousPathRef = useRef(pathname);

  // Close on route change
  useEffect(() => {
    if (previousPathRef.current !== pathname) {
      previousPathRef.current = pathname;
      if (open) onClose();
    }
  }, [pathname, open, onClose]);

  // Focus trap, Escape key, and body scroll lock
  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !containerRef.current) return;

      const focusable = containerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const cleanPhone = phonePrimary.replace(/\s+/g, "");

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-ink-900 px-6 py-5 text-white lg:hidden"
    >
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={onClose}
          className="inline-flex min-h-[44px] items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <Image
            src="/brand/logo-white.svg"
            alt="Plusova Media Solution"
            width={160}
            height={42}
            className="h-10 w-auto"
          />
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-pill text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile links" className="my-6 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex min-h-[52px] items-center rounded-card px-4 text-h3 font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                isActive
                  ? "bg-white/10 text-gold-400"
                  : "text-white hover:bg-white/5"
              )}
            >
              {item.label}
            </Link>
          );
        })}

        <div className="mt-4">
          <Button asChild variant="primary" size="lg" className="w-full">
            <Link href="/contact" onClick={onClose}>
              Get a quote
            </Link>
          </Button>
        </div>
      </nav>

      <div className="border-t border-white/15 pt-4">
        <p className="text-small text-ink-200">Call our team directly</p>
        <a
          href={`tel:${cleanPhone}`}
          className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-body font-semibold text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          {phonePrimary}
        </a>
      </div>
    </div>
  );
}
