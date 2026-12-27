"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { useToast } from "@/components/ui/toast";
import { describeApiError, type ApiErrorBody } from "@/lib/api-error";
import type { OpeningHour, ProofStat } from "@/types";

export interface SettingsFormInitial {
  companyName: string;
  tagline: string;
  aboutShort: string;
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  whatsappNumber: string;
  telegramHandle: string;
  address: string;
  mapEmbedUrl: string;
  openingHours: OpeningHour[];
  facebookUrl: string;
  tiktokUrl: string;
  instagramUrl: string;
  defaultOgImageUrl: string;
  aboutImageUrl: string | null;
  proofStats: ProofStat[];
}

export function SettingsForm({ initial }: { initial: SettingsFormInitial }) {
  const router = useRouter();
  const { toast } = useToast();

  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  const updateHour = (index: number, changes: Partial<OpeningHour>) =>
    setForm((prev) => ({
      ...prev,
      openingHours: prev.openingHours.map((row, i) => (i === index ? { ...row, ...changes } : row)),
    }));

  const updateStat = (index: number, changes: Partial<ProofStat>) =>
    setForm((prev) => ({
      ...prev,
      proofStats: prev.proofStats.map((row, i) => (i === index ? { ...row, ...changes } : row)),
    }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const json = (await res.json()) as { error?: ApiErrorBody };
        toast({
          ...describeApiError(json.error, "Failed to update settings"),
          variant: "danger",
        });
        return;
      }

      toast({ title: "Site settings updated", variant: "success" });
      router.refresh();
    } catch {
      toast({ title: "Network error. Your changes are still here, please try again.", variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-5 rounded-card border border-ink-200 bg-white p-6 shadow-soft"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="set-company">Company name</Label>
          <Input
            id="set-company"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="set-email">Email</Label>
          <Input
            id="set-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="set-tagline">Tagline</Label>
        <Input
          id="set-tagline"
          value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="set-about">Short about text</Label>
        <Textarea
          id="set-about"
          value={form.aboutShort}
          onChange={(e) => setForm({ ...form, aboutShort: e.target.value })}
          className="mt-1.5"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="set-p1">Primary phone</Label>
          <Input
            id="set-p1"
            value={form.phonePrimary}
            onChange={(e) => setForm({ ...form, phonePrimary: e.target.value })}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="set-p2">Secondary phone</Label>
          <Input
            id="set-p2"
            value={form.phoneSecondary}
            onChange={(e) => setForm({ ...form, phoneSecondary: e.target.value })}
            className="mt-1.5"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="set-wa">WhatsApp number</Label>
          <Input
            id="set-wa"
            value={form.whatsappNumber}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="set-tg">Telegram handle</Label>
          <Input
            id="set-tg"
            value={form.telegramHandle}
            onChange={(e) => setForm({ ...form, telegramHandle: e.target.value })}
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="set-address">Office address</Label>
        <Input
          id="set-address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="set-map">Google Maps Embed URL</Label>
        <Input
          id="set-map"
          value={form.mapEmbedUrl}
          onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })}
          className="mt-1.5"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="set-fb">Facebook URL</Label>
          <Input
            id="set-fb"
            value={form.facebookUrl}
            onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="set-tt">TikTok URL</Label>
          <Input
            id="set-tt"
            value={form.tiktokUrl}
            onChange={(e) => setForm({ ...form, tiktokUrl: e.target.value })}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="set-ig">Instagram URL</Label>
          <Input
            id="set-ig"
            value={form.instagramUrl}
            onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
            className="mt-1.5"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <MediaUploader
          id="set-og-img"
          label="Default fallback / OG image"
          folder="site"
          resourceType="image"
          value={form.defaultOgImageUrl}
          onChange={(url) => setForm({ ...form, defaultOgImageUrl: url })}
        />
        <MediaUploader
          id="set-about-img"
          label="About page studio image"
          folder="site"
          resourceType="image"
          value={form.aboutImageUrl ?? ""}
          onChange={(url) => setForm({ ...form, aboutImageUrl: url || null })}
        />
      </div>

      <fieldset className="space-y-3">
        <legend className="text-small font-semibold text-ink-900">Opening hours</legend>
        {form.openingHours.map((row, idx) => (
          <div key={idx} className="grid gap-2 rounded-card border border-ink-200 p-3 sm:grid-cols-[1fr_1fr_auto] sm:border-0 sm:p-0">
            <Input
              aria-label={`Opening days ${idx + 1}`}
              placeholder="Monday - Friday"
              value={row.days}
              onChange={(e) => updateHour(idx, { days: e.target.value })}
            />
            <Input
              aria-label={`Opening times ${idx + 1}`}
              placeholder="8:30 AM - 6:00 PM"
              value={row.hours}
              onChange={(e) => updateHour(idx, { hours: e.target.value })}
            />
            <Button
              type="button"
              variant="ghost"
              size="md"
              disabled={form.openingHours.length === 1}
              aria-label={`Remove opening hours ${idx + 1}`}
              onClick={() =>
                setForm({ ...form, openingHours: form.openingHours.filter((_, i) => i !== idx) })
              }
            >
              Remove
            </Button>
          </div>
        ))}
        {form.openingHours.length < 7 ? (
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() =>
              setForm({ ...form, openingHours: [...form.openingHours, { days: "", hours: "" }] })
            }
          >
            Add opening hours
          </Button>
        ) : null}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-small font-semibold text-ink-900">
          Proof numbers on Home (label, number, suffix)
        </legend>
        {form.proofStats.map((stat, idx) => (
          <div key={idx} className="grid grid-cols-2 gap-2 rounded-card border border-ink-200 p-3 [&>:first-child]:col-span-2 sm:grid-cols-[2fr_1fr_1fr] sm:border-0 sm:p-0 sm:[&>:first-child]:col-span-1">
            <Input
              aria-label={`Proof number ${idx + 1} label`}
              value={stat.label}
              onChange={(e) => updateStat(idx, { label: e.target.value })}
            />
            <Input
              aria-label={`Proof number ${idx + 1} value`}
              value={stat.value}
              onChange={(e) => updateStat(idx, { value: e.target.value })}
            />
            <Input
              aria-label={`Proof number ${idx + 1} suffix`}
              value={stat.suffix}
              onChange={(e) => updateStat(idx, { suffix: e.target.value })}
            />
          </div>
        ))}
      </fieldset>

      <Button type="submit" variant="primary" size="md" disabled={saving}>
        {saving ? "Saving..." : "Save settings"}
      </Button>
    </form>
  );
}