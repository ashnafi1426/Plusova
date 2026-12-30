"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const barRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const timerRef = useRef<number | null>(null);
  const hideRef = useRef<number | null>(null);
  const fadeRef = useRef<number | null>(null);
  const safetyRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const progressRef = useRef<number>(0);
  const activeRef = useRef<boolean>(false);
  const isFirstRender = useRef<boolean>(true);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (hideRef.current !== null) {
      window.clearTimeout(hideRef.current);
      hideRef.current = null;
    }
    if (fadeRef.current !== null) {
      window.clearTimeout(fadeRef.current);
      fadeRef.current = null;
    }
    if (safetyRef.current !== null) {
      window.clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  }, []);

  const applyProgress = (pct: number, visible: boolean) => {
    progressRef.current = pct;
    const bar = barRef.current;
    const inner = innerRef.current;
    if (!bar || !inner) return;
    bar.setAttribute("data-nav-progress", visible ? "active" : "idle");
    bar.style.opacity = visible ? "1" : "0";
    inner.style.width = `${pct}%`;
  };

  const finish = useCallback(() => {
    clearTimers();
    if (!activeRef.current) return;
    const elapsed = Date.now() - startedAtRef.current;
    const minHold = Math.max(0, 220 - elapsed);

    fadeRef.current = window.setTimeout(() => {
      applyProgress(100, true);
      hideRef.current = window.setTimeout(() => {
        if (barRef.current) {
          barRef.current.style.opacity = "0";
        }
        window.setTimeout(() => {
          activeRef.current = false;
          applyProgress(0, false);
        }, 200);
      }, 220);
    }, minHold);
  }, [clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    activeRef.current = true;
    startedAtRef.current = Date.now();
    applyProgress(28, true);

    timerRef.current = window.setInterval(() => {
      const prev = progressRef.current;
      if (prev >= 90) return;
      const next = Math.min(90, prev + Math.max(3, (92 - prev) * 0.2));
      applyProgress(next, true);
    }, 100);

    safetyRef.current = window.setTimeout(() => {
      finish();
    }, 8000);
  }, [clearTimers, finish]);

  useEffect(() => {
    return clearTimers;
  }, [clearTimers]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    finish();
  }, [pathname, searchParams, finish]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }
      try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname && url.search === window.location.search) {
          return;
        }
        start();
      } catch {
        // Ignore malformed URLs
      }
    };

    const onPopState = () => {
      start();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [start]);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      data-nav-progress="idle"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[100] h-[5px] w-full bg-transparent transition-opacity duration-200"
    >
      <div
        ref={innerRef}
        style={{ width: "0%" }}
        className="relative h-full rounded-r-full bg-[#0B4F9C] shadow-[0_2px_10px_rgba(11,79,156,0.6)] transition-[width] duration-200 ease-out"
      >
        <span className="absolute right-0 top-0 h-full w-16 rounded-r-full shadow-[0_0_14px_3px_rgba(11,79,156,0.75)]" />
      </div>
    </div>
  );
}
