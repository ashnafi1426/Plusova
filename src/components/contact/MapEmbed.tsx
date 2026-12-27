interface MapEmbedProps {
  embedUrl: string;
  title?: string;
}

export function MapEmbed({
  embedUrl,
  title = "Key Digital Marketing office location",
}: MapEmbedProps) {
  return (
    <div className="overflow-hidden rounded-card border border-ink-200 bg-ink-50 shadow-soft">
      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[320px] w-full border-0 sm:h-[380px]"
        allowFullScreen
      />
    </div>
  );
}
