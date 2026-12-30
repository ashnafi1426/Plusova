"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import type { FaqItem } from "@/types";
import { useToast } from "@/components/ui/toast";
import { describeApiError, type ApiErrorBody } from "@/lib/api-error";

export interface ServiceFormInitial {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  includedItems: string[];
  audience: string;
  startingPrice: string | null;
  iconName: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
  videoPublicId?: string | null;
  faq: FaqItem[];
  sortOrder: number;
  isPublished: boolean;
}

const MAX_FAQ_ITEMS = 10;

export function ServiceForm({
  initial,
  onSuccess,
}: {
  initial?: ServiceFormInitial;
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initial);

  const [name, setName] = useState(initial?.name ?? "");
  const [shortDescription, setShortDescription] = useState(
    initial?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(initial?.description ?? "");
  const [includedText, setIncludedText] = useState(
    initial?.includedItems.join("\n") ?? ""
  );
  const [audience, setAudience] = useState(initial?.audience ?? "");
  const [startingPrice, setStartingPrice] = useState(initial?.startingPrice ?? "");
  const [iconName, setIconName] = useState(initial?.iconName ?? "Sparkles");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [videoUrl, setVideoUrl] = useState(initial?.videoUrl ?? "");
  const [videoPublicId, setVideoPublicId] = useState(initial?.videoPublicId ?? "");
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? 0);
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);
  const [faq, setFaq] = useState<FaqItem[]>(initial?.faq ?? []);
  const [saving, setSaving] = useState(false);

  const updateFaq = (index: number, changes: Partial<FaqItem>) =>
    setFaq((prev) => prev.map((item, i) => (i === index ? { ...item, ...changes } : item)));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const includedItems = includedText
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      const res = await fetch(
        isEdit ? `/api/admin/services/${initial!.id}` : "/api/admin/services",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            shortDescription,
            description,
            includedItems,
            audience,
            startingPrice: startingPrice.trim() ? startingPrice.trim() : null,
            iconName,
            imageUrl: imageUrl.trim() ? imageUrl.trim() : null,
            videoUrl: videoUrl.trim() ? videoUrl.trim() : null,
            videoPublicId: videoPublicId.trim() ? videoPublicId.trim() : null,
            faq: faq.filter((item) => item.question.trim() || item.answer.trim()),
            sortOrder: Number(sortOrder) || 0,
            isPublished,
          }),
        }
      );

      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as {
          error?: ApiErrorBody;
        };
        toast({ ...describeApiError(json.error, "Failed to save service"), variant: "danger" });
        return;
      }

      toast({ title: isEdit ? "Service updated" : "Service created", variant: "success" });
      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/admin/services");
      }
      router.refresh();
    } catch {
      toast({ title: "Network error. Your changes are still here, please try again.", variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initial) return;
    const res = await fetch(`/api/admin/services/${initial.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast({ title: "Failed to delete service", variant: "danger" });
      return;
    }
    toast({ title: "Service deleted", variant: "success" });
    router.push("/admin/services");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-5 rounded-card border border-ink-200 bg-white p-6 shadow-soft"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="svc-name">Service name *</Label>
          <Input
            id="svc-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="svc-price">Starting price</Label>
          <Input
            id="svc-price"
            value={startingPrice}
            onChange={(e) => setStartingPrice(e.target.value)}
            placeholder="From 25,000 ETB / month"
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="svc-short">Short description *</Label>
        <Input
          id="svc-short"
          required
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="svc-desc">Full description *</Label>
        <Textarea
          id="svc-desc"
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="svc-items">Included items (one per line) *</Label>
        <Textarea
          id="svc-items"
          required
          value={includedText}
          onChange={(e) => setIncludedText(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="svc-audience">Who it is for *</Label>
        <Input
          id="svc-audience"
          required
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="svc-icon">Icon name (Lucide)</Label>
          <Input
            id="svc-icon"
            value={iconName}
            onChange={(e) => setIconName(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="svc-order">Sort order</Label>
          <Input
            id="svc-order"
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            className="mt-1.5"
          />
        </div>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-small font-semibold text-ink-900">
          Frequently asked questions
        </legend>
        {faq.map((item, idx) => (
          <div key={idx} className="space-y-2 rounded-card border border-ink-200 p-3">
            <Input
              aria-label={`Question ${idx + 1}`}
              placeholder="Question"
              value={item.question}
              onChange={(e) => updateFaq(idx, { question: e.target.value })}
            />
            <Textarea
              aria-label={`Answer ${idx + 1}`}
              placeholder="Answer"
              value={item.answer}
              onChange={(e) => updateFaq(idx, { answer: e.target.value })}
            />
            <Button
              type="button"
              variant="ghost"
              size="md"
              aria-label={`Remove question ${idx + 1}`}
              onClick={() => setFaq((prev) => prev.filter((_, i) => i !== idx))}
            >
              Remove
            </Button>
          </div>
        ))}
        {faq.length < MAX_FAQ_ITEMS ? (
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setFaq((prev) => [...prev, { question: "", answer: "" }])}
          >
            Add question
          </Button>
        ) : null}
      </fieldset>

      <MediaUploader
        id="svc-image"
        label="Service preview image / video poster (optional)"
        folder="site"
        resourceType="image"
        value={imageUrl}
        onChange={(url) => setImageUrl(url)}
      />

      <MediaUploader
        id="svc-video"
        label="Service preview video (high-quality MP4/WebM/MOV up to 250 MB, optional)"
        folder="site"
        resourceType="video"
        value={videoUrl}
        onChange={(url, pubId) => {
          setVideoUrl(url);
          setVideoPublicId(pubId ?? "");
        }}
      />

      <label className="inline-flex items-center gap-2 text-small font-semibold">
        <Checkbox
          checked={isPublished}
          onCheckedChange={(v) => setIsPublished(Boolean(v))}
        />
        Published
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-200 pt-4">
        <Button type="submit" variant="primary" size="md" disabled={saving}>
          {saving ? "Saving..." : isEdit ? "Save changes" : "Create service"}
        </Button>
        {isEdit ? (
          <ConfirmDialog
            title="Delete service?"
            description="This service will be removed from the public website."
            triggerLabel="Delete service"
            onConfirm={handleDelete}
          />
        ) : null}
      </div>
    </form>
  );
}