"use client";

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackEvent("share_click", { channel: "copy", url });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-small font-semibold text-ink-700">Share:</span>

      <Button asChild variant="secondary" size="md">
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          onClick={() => trackEvent("share_click", { channel: "facebook", url })}
        >
          Facebook
        </a>
      </Button>

      <Button asChild variant="secondary" size="md">
        <a
          href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Telegram"
          onClick={() => trackEvent("share_click", { channel: "telegram", url })}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Telegram
        </a>
      </Button>

      <Button asChild variant="secondary" size="md">
        <a
          href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          onClick={() => trackEvent("share_click", { channel: "whatsapp", url })}
        >
          WhatsApp
        </a>
      </Button>

      <Button
        type="button"
        variant="ghost"
        size="md"
        onClick={handleCopy}
        aria-label="Copy link"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-success" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            Copy link
          </>
        )}
      </Button>
    </div>
  );
}
