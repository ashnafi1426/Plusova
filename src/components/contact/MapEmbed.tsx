interface MapEmbedProps {
  embedUrl: string;
  title?: string;
}

export function MapEmbed({
  embedUrl,
  title = "Plusova Media Solution office location",
}: MapEmbedProps) {
  return (
    <div className="overflow-hidden rounded-card border border-ink-200 bg-ink-50 shadow-soft">
      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[240px] w-full border-0 sm:h-[360px]"
        allowFullScreen
      />
    </div>
  );
}
