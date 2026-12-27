import { BarChart3, Globe, Palette, Play, TrendingUp } from "lucide-react";

interface ServiceVisualMockupProps {
  slug: string;
  name: string;
}

export function ServiceVisualMockup({ slug, name }: ServiceVisualMockupProps) {
  if (slug === "social-media-management") {
    return (
      <div className="rounded-card border border-ink-700/40 bg-ink-900 p-6 text-white shadow-soft">
        <div className="grid grid-cols-12 items-center gap-4">
          <div className="col-span-8 grid grid-cols-2 gap-3">
            <div className="rounded-card border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-ink-200">Engagement</p>
              <p className="mt-1 text-h3 font-extrabold text-gold-400">+143%</p>
              <div className="mt-4 flex items-end gap-1.5 h-12">
                <span className="w-2 rounded-t bg-gold-500/40 h-4" />
                <span className="w-2 rounded-t bg-gold-500/60 h-6" />
                <span className="w-2 rounded-t bg-gold-500/80 h-9" />
                <span className="w-2 rounded-t bg-gold-500 h-12" />
              </div>
            </div>
            <div className="rounded-card border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-ink-200">Reach</p>
              <p className="mt-1 text-h3 font-extrabold text-gold-400">+24.5k</p>
              <div className="mt-4 flex items-end gap-1.5 h-12">
                <span className="w-2 rounded-t bg-gold-500/40 h-5" />
                <span className="w-2 rounded-t bg-gold-500/60 h-8" />
                <span className="w-2 rounded-t bg-gold-500/80 h-10" />
                <span className="w-2 rounded-t bg-gold-500 h-12" />
              </div>
            </div>
          </div>
          <div className="col-span-4 aspect-[9/16] rounded-card border border-gold-500/40 bg-white/5 p-2 flex flex-col justify-between">
            <div className="h-2 w-8 mx-auto rounded-full bg-white/20" />
            <div className="space-y-1.5">
              <div className="h-10 rounded bg-gold-500/20" />
              <div className="h-2 w-3/4 rounded bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "content-and-video-production") {
    return (
      <div className="flex items-center justify-center rounded-card border border-ink-700/40 bg-ink-900 p-6 text-white shadow-soft">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex aspect-[9/16] w-20 items-center justify-center rounded-card border border-white/15 bg-white/5">
            <Play className="h-5 w-5 text-gold-400" aria-hidden="true" />
          </div>
          <div className="relative flex aspect-[9/16] w-36 flex-col items-center justify-center rounded-card border-2 border-gold-500 bg-gradient-to-b from-white/10 to-black/60 p-3 shadow-soft">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-pill bg-gold-500 text-ink-900">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <p className="mt-3 text-center text-xs font-semibold text-gold-300">
              9:16 Vertical Reels
            </p>
          </div>
          <div className="hidden sm:flex aspect-[9/16] w-20 items-center justify-center rounded-card border border-white/15 bg-white/5">
            <Play className="h-5 w-5 text-gold-400" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === "paid-ads") {
    return (
      <div className="rounded-card border border-ink-700/40 bg-ink-900 p-6 text-white shadow-soft">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-card border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-ink-200">ROAS</span>
              <TrendingUp className="h-4 w-4 text-gold-400" aria-hidden="true" />
            </div>
            <p className="mt-1 text-h2 font-extrabold text-gold-400">2.84x</p>
          </div>
          <div className="rounded-card border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-ink-200">Conversion</span>
              <BarChart3 className="h-4 w-4 text-gold-400" aria-hidden="true" />
            </div>
            <p className="mt-1 text-h2 font-extrabold text-white">+68%</p>
          </div>
        </div>
        <div className="mt-3 rounded-card border border-white/10 bg-white/5 p-4">
          <p className="text-xs font-semibold text-ink-200">Ad Creative Testing</p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-gold-500" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === "branding-and-design") {
    return (
      <div className="rounded-card border border-ink-700/40 bg-ink-900 p-6 text-white shadow-soft">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-card border border-white/10 bg-white/5 p-4">
            <Palette className="h-5 w-5 text-gold-400" aria-hidden="true" />
            <p className="mt-3 text-xs font-semibold text-ink-200">Brand Palette</p>
            <div className="mt-2 flex gap-1.5">
              <span className="h-5 w-5 rounded bg-gold-500" />
              <span className="h-5 w-5 rounded bg-ink-900 border border-white/20" />
              <span className="h-5 w-5 rounded bg-white" />
            </div>
          </div>
          <div className="col-span-2 flex flex-col justify-between rounded-card border border-white/10 bg-white/5 p-4">
            <p className="text-xs text-ink-200">Typography &amp; Visual Identity</p>
            <p className="mt-2 text-h1 font-extrabold text-gold-400">Aa</p>
            <p className="text-xs text-ink-200">Montserrat Bold / Regular</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-ink-700/40 bg-ink-900 p-6 text-white shadow-soft">
      <div className="rounded-card border border-white/15 bg-white/5 p-5">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="ml-2 text-xs text-ink-200">{name}</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="h-4 w-2/3 rounded bg-gold-500/80" />
            <div className="h-3 w-full rounded bg-white/15" />
            <div className="h-8 w-28 rounded-pill bg-gold-500 mt-3" />
          </div>
          <Globe className="h-12 w-12 shrink-0 text-gold-400" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
