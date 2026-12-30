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
  phone: string | null;
  email: string | null;
  tiktokUrl: string | null;
  portfolioUrl: string | null;
  telegramUrl: string | null;
  linkedinUrl: string | null;
  instagramUrl: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export function TeamForm({
  initial,
  onSuccess,
}: {
  initial?: TeamFormInitial;
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initial);

  const [name, setName] = useState(initial?.name ?? "");
  const [role, setRole] = useState(initial?.role ?? "");
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [photoUrl, setPhotoUrl] = useState(initial?.photoUrl ?? "/brand/og-default.jpg");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [tiktokUrl, setTiktokUrl] = useState(initial?.tiktokUrl ?? "");
  const [portfolioUrl, setPortfolioUrl] = useState(initial?.portfolioUrl ?? "");
  const [telegramUrl, setTelegramUrl] = useState(initial?.telegramUrl ?? "");
  const [linkedinUrl, setLinkedinUrl] = useState(initial?.linkedinUrl ?? "");
  const [instagramUrl, setInstagramUrl] = useState(initial?.instagramUrl ?? "");
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? 0);
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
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
            phone: phone.trim() ? phone.trim() : null,
            email: email.trim() ? email.trim() : null,
            tiktokUrl: tiktokUrl.trim() ? tiktokUrl.trim() : null,
            portfolioUrl: portfolioUrl.trim() ? portfolioUrl.trim() : null,
            telegramUrl: telegramUrl.trim() ? telegramUrl.trim() : null,
            linkedinUrl: linkedinUrl.trim() ? linkedinUrl.trim() : null,
            instagramUrl: instagramUrl.trim() ? instagramUrl.trim() : null,
            sortOrder: Math.max(0, Math.floor(Number(sortOrder) || 0)),
            isPublished,
          }),
        }
      );

      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: ApiErrorBody };
        const described = describeApiError(json.error, "Failed to save team member");
        setFormError(described.description || described.title);
        toast({
          ...described,
          variant: "danger",
        });
        return;
      }

      toast({
        title: isEdit ? "Team member updated" : "Team member created",
        variant: "success",
      });
      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/admin/team");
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
      className="max-w-3xl space-y-6 rounded-2xl border border-ink-200/80 bg-white p-6 shadow-xs"
    >
      {formError ? (
        <div
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-small font-medium text-danger"
        >
          {formError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="team-name">Full Name *</Label>
          <Input
            id="team-name"
            required
            placeholder="e.g. Abebe Kebede"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="team-role">Role / Title *</Label>
          <Input
            id="team-role"
            required
            placeholder="e.g. Founder & Creative Director"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="team-bio">Short Bio *</Label>
        <Textarea
          id="team-bio"
          required
          minLength={10}
          placeholder="Describe their experience, skills, and role at Plusova Media Solution..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <MediaUploader
        id="team-photo"
        label="Profile Photo *"
        folder="team"
        resourceType="image"
        value={photoUrl}
        onChange={(url) => setPhotoUrl(url)}
      />

      {/* Contact Information */}
      <div className="space-y-4 border-t border-ink-100 pt-5">
        <h3 className="text-small font-bold uppercase tracking-wider text-ink-500">
          Contact Information (Optional)
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="team-phone">Phone Number</Label>
            <Input
              id="team-phone"
              type="tel"
              placeholder="+251 939 05 22 26"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="team-email">Email Address</Label>
            <Input
              id="team-email"
              type="email"
              placeholder="name@plusova.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5"
            />
          </div>
        </div>
      </div>

      {/* Social & Portfolio Links */}
      <div className="space-y-4 border-t border-ink-100 pt-5">
        <h3 className="text-small font-bold uppercase tracking-wider text-ink-500">
          Social &amp; Portfolio Links (Optional)
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="team-tiktok">TikTok Page URL</Label>
            <Input
              id="team-tiktok"
              type="url"
              placeholder="https://www.tiktok.com/@username"
              value={tiktokUrl}
              onChange={(e) => setTiktokUrl(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="team-portfolio">Portfolio or Website URL</Label>
            <Input
              id="team-portfolio"
              type="url"
              placeholder="https://portfolio.example.com"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="team-telegram">Telegram URL</Label>
            <Input
              id="team-telegram"
              type="url"
              placeholder="https://t.me/username"
              value={telegramUrl}
              onChange={(e) => setTelegramUrl(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="team-li">LinkedIn URL</Label>
            <Input
              id="team-li"
              type="url"
              placeholder="https://linkedin.com/in/username"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="team-ig">Instagram URL</Label>
            <Input
              id="team-ig"
              type="url"
              placeholder="https://instagram.com/username"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              className="mt-1.5"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 border-t border-ink-100 pt-5">
        <div className="w-32">
          <Label htmlFor="team-order">Sort order</Label>
          <Input
            id="team-order"
            type="number"
            min={0}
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
