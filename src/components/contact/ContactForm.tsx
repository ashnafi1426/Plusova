"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BUDGET_RANGES } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { enquiryCreateSchema } from "@/validation/enquiry";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export interface ContactServiceOption {
  id: string;
  slug: string;
  name: string;
}

interface ContactFormProps {
  services: ContactServiceOption[];
  sourcePage?: string;
}

type EnquiryFormValues = z.input<typeof enquiryCreateSchema>;

export function ContactForm({
  services,
  sourcePage = "/contact",
}: ContactFormProps) {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") ?? "";
  const matchedService = services.find(
    (s) => s.slug === serviceParam || s.id === serviceParam
  );

  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  const rawSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  const siteKey =
    rawSiteKey && !rawSiteKey.startsWith("http")
      ? rawSiteKey
      : "1x00000000000000000000AA";

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryCreateSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      serviceId: matchedService?.id ?? "",
      budgetRange: undefined,
      message: "",
      sourcePage,
      turnstileToken: "",
      website: "",
    },
  });

  useEffect(() => {
    if (matchedService) {
      setValue("serviceId", matchedService.id);
    }
  }, [matchedService, setValue]);

  const renderTurnstile = () => {
    if (!turnstileRef.current || !window.turnstile || widgetIdRef.current) return;
    try {
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        callback: (token) => {
          setValue("turnstileToken", token, { shouldValidate: true });
        },
        "expired-callback": () => {
          setValue("turnstileToken", "", { shouldValidate: true });
        },
        "error-callback": () => {
          setValue("turnstileToken", "", { shouldValidate: true });
        },
      });
    } catch {
      // Prevent invalid or misconfigured Turnstile keys from crashing the contact page.
    }
  };

  useEffect(() => {
    renderTurnstile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const messageValue = watch("message") ?? "";
  const selectedServiceId = watch("serviceId") ?? "";
  const selectedBudget = watch("budgetRange") ?? "";

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.status === 429) {
        setServerError(
          "You have sent several enquiries recently. Please wait a little or call us directly."
        );
        return;
      }

      const json = (await res.json()) as {
        success: boolean;
        error?: { message?: string };
      };

      if (!res.ok || !json.success) {
        setServerError(
          json.error?.message ?? "Could not send your enquiry. Please try again."
        );
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
          setValue("turnstileToken", "");
        }
        return;
      }

      trackEvent("form_submit", { source_page: sourcePage });
      setSubmitted(true);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-card border border-gold-300 bg-gold-50 p-8 text-center shadow-soft"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
        <h2 className="mt-4 text-h2 text-ink-900">
          Thanks, we will reply within one working day
        </h2>
        <p className="mt-2 text-body text-ink-700">
          Our team received your details and will reach out by phone or message shortly.
        </p>
      </div>
    );
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={renderTurnstile}
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-card border border-ink-200 bg-white p-4 shadow-soft sm:p-8"
      >
        <div>
          <h2 className="text-h2 text-ink-900">Request a quote</h2>
          <p className="mt-1 text-small text-ink-700">
            Tell us what you want to achieve and we will prepare a clear plan.
          </p>
        </div>

        {/* Honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div>
          <Label htmlFor="enquiry-name">Your name *</Label>
          <Input
            id="enquiry-name"
            placeholder="Dawit Mekonnen"
            aria-invalid={Boolean(errors.name)}
            className={`mt-1.5 ${errors.name ? "border-danger focus-visible:ring-danger" : ""}`}
            {...register("name")}
          />
          {errors.name ? (
            <p className="mt-1 text-small text-danger">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="enquiry-phone">Phone or WhatsApp number *</Label>
            <Input
              id="enquiry-phone"
              type="tel"
              placeholder="0969 90 90 69"
              aria-invalid={Boolean(errors.phone)}
              className={`mt-1.5 ${errors.phone ? "border-danger focus-visible:ring-danger" : ""}`}
              {...register("phone")}
            />
            {errors.phone ? (
              <p className="mt-1 text-small text-danger">{errors.phone.message}</p>
            ) : null}
          </div>

          <div>
            <Label htmlFor="enquiry-email">Email (optional)</Label>
            <Input
              id="enquiry-email"
              type="email"
              placeholder="you@business.com"
              aria-invalid={Boolean(errors.email)}
              className={`mt-1.5 ${errors.email ? "border-danger focus-visible:ring-danger" : ""}`}
              {...register("email")}
            />
            {errors.email ? (
              <p className="mt-1 text-small text-danger">{errors.email.message}</p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <Label htmlFor="enquiry-service">Service</Label>
            <Select
              value={selectedServiceId}
              onValueChange={(val) => setValue("serviceId", val)}
            >
              <SelectTrigger id="enquiry-service" className="mt-1.5 w-full">
                <SelectValue placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((svc) => (
                  <SelectItem key={svc.id} value={svc.id}>
                    {svc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="min-w-0">
            <Label htmlFor="enquiry-budget">Monthly budget (optional)</Label>
            <Select
              value={selectedBudget}
              onValueChange={(val) =>
                setValue("budgetRange", val as (typeof BUDGET_RANGES)[number])
              }
            >
              <SelectTrigger id="enquiry-budget" className="mt-1.5 w-full">
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                {BUDGET_RANGES.map((range) => (
                  <SelectItem key={range} value={range}>
                    {range}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="enquiry-message">How can we help? *</Label>
            <span className="text-xs text-ink-500">
              {messageValue.length} / 1500
            </span>
          </div>
          <Textarea
            id="enquiry-message"
            placeholder="Tell us about your business, goals, and timeline..."
            aria-invalid={Boolean(errors.message)}
            className="mt-1.5"
            {...register("message")}
          />
          {errors.message ? (
            <p className="mt-1 text-small text-danger">{errors.message.message}</p>
          ) : null}
        </div>

        <div className="max-w-full overflow-hidden">
          <div ref={turnstileRef} className="origin-left scale-[0.94] sm:scale-100" />
          {errors.turnstileToken ? (
            <p className="mt-1 text-small text-danger">
              {errors.turnstileToken.message}
            </p>
          ) : null}
        </div>

        {serverError ? (
          <div
            role="alert"
            className="rounded-card border border-danger/30 bg-danger-light p-3 text-small font-medium text-danger"
          >
            {serverError}
          </div>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? "Sending..." : "Send request"}
        </Button>
      </form>
    </>
  );
}
