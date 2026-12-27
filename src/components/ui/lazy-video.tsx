"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** A looping preview video that downloads nothing until the visitor scrolls near it. */
export function LazyVideo({ src, ...props }: ComponentPropsWithoutRef<"video"> & { src: string }) {
  const { ref, isInView } = useInView<HTMLVideoElement>({
    threshold: 0,
    rootMargin: "200px 0px",
  });
  const reducedMotion = useReducedMotion();

  return (
    <video
      ref={ref}
      {...props}
      src={isInView ? `${src}#t=0.1` : undefined}
      preload={isInView ? "metadata" : "none"}
      autoPlay={isInView && !reducedMotion}
      loop
      playsInline
    />
  );
}
