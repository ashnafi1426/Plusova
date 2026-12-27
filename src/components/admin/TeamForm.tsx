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

export interface TeamFormInitial {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  linkedinUrl: string | null;
  instagramUrl: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export function TeamForm({ initial }: { initial?: TeamFormInitial }) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initial);

  const [name, setName] = useState(initial?.name ?? "");
  const [role, setRole] = useState(initial?.role ?? "");
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [photoUrl, setPhotoUrl] = useState(initial?.photoUrl ?? "/brand/og-default.jpg");
  const [linkedinUrl, setLinkedinUrl] = useState(initial?.linkedinUrl ?? "");
  const [instagramUrl, setInstagramUrl] = useState(initial?.instagramUrl ?? "");
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? 0);
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(
        isEdit ? `/api/admin/team/${initial!.id}` : "/api/admin/team",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            role,
            bio,
            photoUrl,
            linkedinUrl: linkedinUrl.trim() ? linkedinUrl.trim() : null,
            instagramUrl: instagramUrl.trim() ? instagramUrl.trim() : null,
            sortOrder: Number(sortOrder) || 0,
            isPublished,
          }),
        }
      );

      if (!res.ok) {
        const json = (await res.json()) as { error?: ApiErrorBody };
        toast({
          ...describeApiError(json.error, "Failed to save team member"),
          variant: "danger",
        });
        return;
      }

      toast({
        title: isEdit ? "Team member updated" : "Team member created",
        variant: "success",
      });
      router.push("/admin/team");
      router.refresh();
    } catch {
      toast({ title: "Network error. Your changes are still here, please try again.", variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initial) return;
    const res = await fetch(`/api/admin/team/${initial.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast({ title: "Failed to delete team member", variant: "danger" });
      return;
    }
    toast({ title: "Team member deleted", variant: "success" });
    router.push("/admin/team");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-5 rounded-card border border-ink-200 bg-white p-6 shadow-soft"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="team-name">Name *</Label>
          <Input
            id="team-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="team-role">Role *</Label>
          <Input
            id="team-role"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="team-bio">Short bio *</Label>
        <Textarea
          id="team-bio"
          required
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <MediaUploader
        id="team-photo"
        label="Photo *"
        folder="team"
        resourceType="image"
        value={photoUrl}
        onChange={(url) => setPhotoUrl(url)}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="team-li">LinkedIn URL (optional)</Label>
          <Input
            id="team-li"
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="team-ig">Instagram URL (optional)</Label>
          <Input
            id="team-ig"
            value={instagramUrl}
            onChange={(e) => setInstagramUrl(e.target.value)}
            className="mt-1.5"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div className="w-32">
          <Label htmlFor="team-order">Sort order</Label>
          <Input
            id="team-order"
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
          {saving ? "Saving..." : isEdit ? "Save changes" : "Add team member"}
        </Button>
        {isEdit ? (
          <ConfirmDialog
            title="Remove team member?"
            description="This team member will be removed permanently."
            triggerLabel="Delete"
            onConfirm={handleDelete}
          />
        ) : null}
      </div>
    </form>
  );
}