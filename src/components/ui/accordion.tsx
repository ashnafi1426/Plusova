"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionContextValue {
  openValues: string[];
  toggle: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<{
  value: string;
  isOpen: boolean;
  triggerId: string;
  contentId: string;
} | null>(null);

interface AccordionProps {
  type?: "single" | "multiple";
  collapsible?: boolean;
  defaultValue?: string | string[];
  className?: string;
  children: React.ReactNode;
}

export function Accordion({
  type = "single",
  collapsible = false,
  defaultValue,
  className,
  children,
}: AccordionProps) {
  const [openValues, setOpenValues] = React.useState<string[]>(() => {
    if (!defaultValue) return [];
    return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
  });

  const toggle = React.useCallback(
    (value: string) => {
      setOpenValues((prev) => {
        const isOpen = prev.includes(value);
        if (type === "multiple") {
          return isOpen ? prev.filter((v) => v !== value) : [...prev, value];
        }
        if (isOpen) {
          return collapsible ? [] : prev;
        }
        return [value];
      });
    },
    [type, collapsible]
  );

  return (
    <AccordionContext.Provider value={{ openValues, toggle }}>
      <div className={cn("w-full", className)} data-orientation="vertical">
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  value: string;
  className?: string;
  children: React.ReactNode;
}

export function AccordionItem({ value, className, children }: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);
  const reactId = React.useId();
  const isOpen = ctx?.openValues.includes(value) ?? false;

  return (
    <AccordionItemContext.Provider
      value={{
        value,
        isOpen,
        triggerId: `acc-trigger-${reactId}`,
        contentId: `acc-content-${reactId}`,
      }}
    >
      <div
        data-state={isOpen ? "open" : "closed"}
        className={cn(
          "mb-3 rounded-[6px] bg-ink-50 px-5 data-[state=open]:bg-white data-[state=open]:shadow-soft data-[state=open]:ring-1 data-[state=open]:ring-ink-200",
          className
        )}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const acc = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);

  if (!acc || !item) return null;

  return (
    <h3 className="flex">
      <button
        id={item.triggerId}
        type="button"
        aria-expanded={item.isOpen}
        aria-controls={item.contentId}
        data-state={item.isOpen ? "open" : "closed"}
        onClick={() => acc.toggle(item.value)}
        className={cn(
          "flex min-h-[48px] flex-1 items-center justify-between gap-3 py-4 text-left font-heading text-body font-bold text-ink-900 transition-colors hover:text-ink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 [&[data-state=open]>svg]:rotate-180",
          className
        )}
      >
        <span>{children}</span>
        <ChevronDown
          className="h-5 w-5 shrink-0 text-ink-500 transition-transform duration-200"
          aria-hidden="true"
        />
      </button>
    </h3>
  );
}

export function AccordionContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const item = React.useContext(AccordionItemContext);
  if (!item || !item.isOpen) return null;

  return (
    <div
      id={item.contentId}
      role="region"
      aria-labelledby={item.triggerId}
      className={cn("overflow-hidden pb-4 text-small text-ink-700", className)}
    >
      {children}
    </div>
  );
}
