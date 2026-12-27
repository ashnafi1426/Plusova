import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Lets content rise gently into place as it scrolls into view. Pure CSS, and it
 * never hides anything, so pages stay readable before scripts load.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
