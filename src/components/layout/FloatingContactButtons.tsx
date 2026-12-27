"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface FloatingContactButtonsProps {
  whatsappNumber: string;
  telegramHandle: string;
  hidden?: boolean;
}

const WHATSAPP_PREFILL = encodeURIComponent(
  "Hello Key Digital, I would like to ask about..."
);

export function FloatingContactButtons({
  whatsappNumber,
  telegramHandle,
  hidden = false,
}: FloatingContactButtonsProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // Stay out of the way of the opening call-to-action on small screens.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The contact page already lists both channels, and the buttons would cover its form.
  if (hidden || pathname === "/contact") return null;

  const cleanWhatsapp = whatsappNumber.replace(/[^\d]/g, "");
  const cleanTelegram = telegramHandle.replace(/^@/, "");

  return (
    <div
      role="group"
      aria-label="Quick contact channels"
      className={cn(
        "fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex-col gap-3 lg:flex",
        scrolled ? "flex" : "hidden"
      )}
    >
      <a
        href={`https://wa.me/${cleanWhatsapp}?text=${WHATSAPP_PREFILL}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => trackEvent("contact_whatsapp_click", { location: "floating_button" })}
        className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-[#25D366] text-white shadow-soft transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
      <a
        href={`https://t.me/${cleanTelegram}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on Telegram"
        onClick={() => trackEvent("contact_telegram_click", { location: "floating_button" })}
        className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-[#229ED9] text-white shadow-soft transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
      >
        <Send className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
