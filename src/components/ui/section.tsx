import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  variant?: "white" | "muted" | "dark";
}

export function Section({
  id,
  children,
  className,
  containerClassName,
  variant = "white",
}: SectionProps) {
  const variantClasses = {
    white: "bg-white text-ink-900",
    muted: "bg-ink-50 text-ink-900",
    dark: "bg-ink-900 text-white",
  }[variant];

  return (
    <section
      id={id}
      className={cn("py-16 lg:py-[100px]", variantClasses, className)}
    >
      <div className={cn("mx-auto w-full max-w-container px-4 sm:px-6", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 text-small font-bold uppercase tracking-[0.06em]",
            dark ? "text-gold-400" : "text-gold-700"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className={cn("text-h1 text-balance", dark ? "text-white" : "text-ink-900")}>{title}</h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-body lg:text-xl lg:leading-8",
            dark ? "text-ink-200" : "text-ink-700"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
