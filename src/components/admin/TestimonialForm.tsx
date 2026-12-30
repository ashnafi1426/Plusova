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
import { useToast } from "@/components/ui/toast";
import { describeApiError, type ApiErrorBody } from "@/lib/api-error";

export interface TestimonialFormInitial {
  id: string;
  quote: string;
  personName: string;
  role: string;
  businessName: string;
  photoUrl: string | null;
  videoUrl: string | null;
  isPublished: boolean;
  sortOrder: number;
}

export function TestimonialForm({
  initial,
  onSuccess,
}: {
  initial?: TestimonialFormInitial;
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initial);

  const [quote, setQuote] = useState(initial?.quote ?? "");
  const [personName, setPersonName] = useState(initial?.personName ?? "");
  const [role, setRole] = useState(initial?.role ?? "");
  const [businessName, setBusinessName] = useState(initial?.businessName ?? "");
  const [photoUrl, setPhotoUrl] = useState(initial?.photoUrl ?? "");
  const [videoUrl, setVideoUrl] = useState(initial?.videoUrl ?? "");
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? 0);
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (quote.trim().length < 3) {
      setFormError("Quote must be at least 3 characters.");
      return;
    }
    if (personName.trim().length < 2) {
      setFormError("Person name must be at least 2 characters.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(
        isEdit
          ? `/api/admin/testimonials/${initial!.id}`
          : "/api/admin/testimonials",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            quote,
            personName,
            role,
            businessName,
            photoUrl: photoUrl.trim() ? photoUrl.trim() : null,
            videoUrl: videoUrl.trim() ? videoUrl.trim() : null,
            sortOrder: Math.max(0, Math.floor(Number(sortOrder) || 0)),
            isPublished,
          }),
        }
      );

      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: ApiErrorBody };
        const described = describeApiError(json.error, "Failed to save testimonial");
        setFormError(described.description || described.title);
        toast({
          ...described,
          variant: "danger",
        });
        return;
      }

      toast({
        title: isEdit ? "Testimonial updated" : "Testimonial created",
        variant: "success",
      });
      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/admin/testimonials");
      }
      router.refresh();
    } catch {
      const msg = "Network error. Your changes are still here, please try again.";
      setFormError(msg);
      toast({ title: msg, variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initial) return;
    const res = await fetch(`/api/admin/testimonials/${initial.id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast({ title: "Failed to delete testimonial", variant: "danger" });
      return;
    }
    toast({ title: "Testimonial deleted", variant: "success" });
    router.push("/admin/testimonials");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-5 rounded-card border border-ink-200 bg-white p-6 shadow-soft"
    >
      {formError ? (
        <div
          role="alert"
          className="rounded-card border border-danger/30 bg-danger/10 px-4 py-3 text-small font-medium text-danger"
        >
          {formError}
        </div>
      ) : null}

      <div>
        <Label htmlFor="test-quote">Quote *</Label>
        <Textarea
          id="test-quote"
          required
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="test-name">Person name *</Label>
          <Input
            id="test-name"
            required
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="test-role">Role *</Label>
          <Input
            id="test-role"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="test-biz">Business name *</Label>
          <Input
            id="test-biz"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="mt-1.5"
          />
        </div>
      </div>

      <MediaUploader
        id="test-photo"
        label="Photo (optional)"
        folder="testimonials"
        resourceType="image"
        value={photoUrl}
        onChange={(url) => setPhotoUrl(url)}
      />

      <MediaUploader
        id="test-video"
        label="Video testimonial (optional)"
        folder="testimonials"
        resourceType="video"
        value={videoUrl}
        onChange={(url) => setVideoUrl(url)}
      />

      <div className="flex flex-wrap items-center gap-6">
        <div className="w-32">
          <Label htmlFor="test-order">Sort order</Label>
          <Input
            id="test-order"
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            className="mt-1.5"
          />
        </div>
        <label className="mt-6 inline-flex items-center gap-2 text-small font-semibold">
          <Checkbox
            checked={isPublished}
            onCheckedChange={(v) => setIsPublished(Boolean(v))}
          />
          Published
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-200 pt-4">
        <Button type="submit" variant="primary" size="md" disabled={saving}>
          {saving ? "Saving..." : isEdit ? "Save changes" : "Create testimonial"}
        </Button>
        {isEdit ? (
          <ConfirmDialog
            title="Delete testimonial?"
            description="This testimonial will be removed permanently."
            triggerLabel="Delete"
            onConfirm={handleDelete}
          />
        ) : null}
      </div>
    </form>
  );
}