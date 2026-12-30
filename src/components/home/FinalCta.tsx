import Link from "next/link";
import { MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FinalCtaProps {
  settings: {
    phonePrimary: string;
    phoneSecondary: string;
    whatsappNumber: string;
    telegramHandle: string;
  };
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}

/** Closing contact band shared by every public page. */
export function FinalCta({
  settings,
  title = "Ready to grow your brand?",
  subtitle = "Tell us about your business. The first strategy call is free.",
  buttonLabel = "Book a free strategy call",
}: FinalCtaProps) {
  const cleanWa = settings.whatsappNumber.replace(/[^\d]/g, "");
  const cleanTg = settings.telegramHandle.replace(/^@/, "");
  const waText = encodeURIComponent("Hello Plusova, I would like to ask about...");

  const channels = [
    ...[settings.phonePrimary, settings.phoneSecondary].filter(Boolean).map((phone) => ({
      href: `tel:${phone.replace(/\s+/g, "")}`,
      label: phone,
      Icon: Phone,
      external: false,
    })),
    {
      href: `https://wa.me/${cleanWa}?text=${waText}`,
      label: "Chat on WhatsApp",
      Icon: MessageCircle,
      external: true,
    },
    {
      href: `https://t.me/${cleanTg}`,
      label: "Message us on Telegram",
      Icon: Send,
      external: true,
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gold-500 py-16 text-center text-ink-900 lg:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(17,17,17,0.12)_1.5px,transparent_1.5px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,black,transparent_35%,transparent_65%,black)]"
      />
      <div className="mx-auto w-full max-w-container px-4 sm:px-6">
        <h2 className="text-h1 text-balance">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-body font-medium lg:text-xl lg:leading-8">{subtitle}</p>
        <Button asChild variant="dark" size="lg" className="mt-7 w-full sm:w-auto">
          <Link href="/contact">{buttonLabel}</Link>
        </Button>
        <ul className="mt-7 grid grid-cols-1 justify-items-center gap-y-1 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-8">
          {channels.map(({ href, label, Icon, external }) => (
            <li key={href}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex min-h-[44px] items-center gap-2 text-body font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900"
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
