"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Industry } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/ui/toast";
import { describeApiError, type ApiErrorBody } from "@/lib/api-error";
import { INDUSTRY_LABELS } from "@/lib/seo";
import { MAX_PROJECT_RESULTS } from "@/lib/constants";

export interface ProjectFormInitial {
  id: string;
  title: string;
  clientName: string;
  industry: Industry;
  summary: string;
  problem: string;
  solution: string;
  videoUrl: string | null;
  videoPublicId: string | null;
  posterUrl: string;
  clientQuote: string | null;
  clientPermission: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
  results: Array<{ label: string; value: string }>;
  serviceIds: string[];
}

interface ProjectFormProps {
  initial?: ProjectFormInitial;
  services: Array<{ id: string; name: string }>;
  onSuccess?: () => void;
}

export function ProjectForm({ initial, services, onSuccess }: ProjectFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [clientName, setClientName] = useState(initial?.clientName ?? "");
  const [industry, setIndustry] = useState<Industry>(initial?.industry ?? "BEAUTY");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [problem, setProblem] = useState(initial?.problem ?? "");
  const [solution, setSolution] = useState(initial?.solution ?? "");
  const [posterUrl, setPosterUrl] = useState(initial?.posterUrl ?? "/brand/og-default.jpg");
  const [videoUrl, setVideoUrl] = useState(initial?.videoUrl ?? "");
  const [videoPublicId, setVideoPublicId] = useState(initial?.videoPublicId ?? "");
  const [clientQuote, setClientQuote] = useState(initial?.clientQuote ?? "");
  const [clientPermission, setClientPermission] = useState(
    initial?.clientPermission ?? false
  );
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? false);
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? 0);
  const [serviceIds, setServiceIds] = useState<string[]>(initial?.serviceIds ?? []);
  const [results, setResults] = useState<Array<{ label: string; value: string }>>(
    initial?.results ?? [{ label: "", value: "" }]
  );
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (isPublished && !clientPermission) {
      const msg = "A project cannot be published without client permission.";
      setFormError(msg);
      toast({
        title: "Client permission required",
        description: msg,
        variant: "danger",
      });
      return;
    }

    setSaving(true);
    try {
      const cleanResults = results
        .filter((r) => r.label.trim() && r.value.trim())
        .slice(0, MAX_PROJECT_RESULTS)
        .map((r, idx) => ({ ...r, sortOrder: idx + 1 }));

      const payload = {
        title,
        clientName,
        industry,
        summary,
        problem,
        solution,
        posterUrl,
        videoUrl: videoUrl.trim() ? videoUrl.trim() : null,
        videoPublicId: videoPublicId.trim() ? videoPublicId.trim() : null,
        clientQuote: clientQuote.trim() ? clientQuote.trim() : null,
        clientPermission,
        isPublished,
        isFeatured,
        sortOrder: Number(sortOrder) || 0,
        serviceIds,
        results: cleanResults,
      };

      const res = await fetch(
        isEdit ? `/api/admin/projects/${initial!.id}` : "/api/admin/projects",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const json = (await res.json()) as {
        success: boolean;
        error?: ApiErrorBody;
      };

      if (!res.ok || !json.success) {
        const described = describeApiError(json.error, "Failed to save project");
        setFormError(described.description || described.title);
        toast({
          ...described,
          variant: "danger",
        });
        return;
      }

      toast({ title: isEdit ? "Project updated" : "Project created", variant: "success" });
      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/admin/projects");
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
    const res = await fetch(`/api/admin/projects/${initial.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast({ title: "Failed to delete project", variant: "danger" });
      return;
    }
    toast({ title: "Project deleted", variant: "success" });
    router.push("/admin/projects");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-6 rounded-card border border-ink-200 bg-white p-6 shadow-soft"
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
          <Label htmlFor="proj-title">Title *</Label>
          <Input
            id="proj-title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="proj-client">Client name *</Label>
          <Input
            id="proj-client"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="mt-1.5"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="proj-industry">Industry *</Label>
          <Select value={industry} onValueChange={(v) => setIndustry(v as Industry)}>
            <SelectTrigger id="proj-industry" className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.entries(INDUSTRY_LABELS) as Array<[Industry, string]>).map(
                ([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="proj-order">Sort order</Label>
          <Input
            id="proj-order"
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="proj-summary">Summary *</Label>
        <Textarea
          id="proj-summary"
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="proj-problem">Problem *</Label>
          <Textarea
            id="proj-problem"
            required
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="proj-solution">What we did *</Label>
          <Textarea
            id="proj-solution"
            required
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className="mt-1.5"
          />
        </div>
      </div>

      <MediaUploader
        id="proj-poster"
        label="Poster image *"
        folder="projects"
        resourceType="image"
        value={posterUrl}
        onChange={(url) => setPosterUrl(url)}
      />

      <MediaUploader
        id="proj-video"
        label="9:16 Video URL (optional)"
        folder="projects"
        resourceType="video"
        value={videoUrl}
        onChange={(url, pubId) => {
          setVideoUrl(url);
          setVideoPublicId(pubId ?? "");
        }}
      />

      <div>
        <Label htmlFor="proj-quote">Client quote (optional)</Label>
        <Textarea
          id="proj-quote"
          value={clientQuote}
          onChange={(e) => setClientQuote(e.target.value)}
          className="mt-1.5"
        />
      </div>

      {/* Results (max 4) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Results (up to {MAX_PROJECT_RESULTS})</Label>
          {results.length < MAX_PROJECT_RESULTS ? (
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => setResults((prev) => [...prev, { label: "", value: "" }])}
            >
              Add result
            </Button>
          ) : null}
        </div>
        {results.map((r, idx) => (
          <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Input
              placeholder="Metric label (e.g. Reel Views)"
              value={r.label}
              onChange={(e) =>
                setResults((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, label: e.target.value } : item
                  )
                )
              }
            />
            <Input
              placeholder="Value (e.g. 145K+)"
              value={r.value}
              onChange={(e) =>
                setResults((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, value: e.target.value } : item
                  )
                )
              }
            />
          </div>
        ))}
      </div>

      {/* Services */}
      <div className="space-y-2">
        <Label>Services used</Label>
        <div className="flex flex-wrap gap-4 pt-1">
          {services.map((svc) => (
            <label key={svc.id} className="inline-flex items-center gap-2 text-small">
              <Checkbox
                checked={serviceIds.includes(svc.id)}
                onCheckedChange={() => toggleService(svc.id)}
              />
              {svc.name}
            </label>
          ))}
        </div>
      </div>

      {/* Flags */}
      <div className="space-y-2 border-t border-ink-200 pt-4">
        <div className="flex flex-wrap gap-6">
          <label className="inline-flex items-center gap-2 text-small font-semibold">
            <Checkbox
              checked={clientPermission}
              onCheckedChange={(v) => setClientPermission(Boolean(v))}
            />
            Client gave written permission
          </label>
          <label className="inline-flex items-center gap-2 text-small font-semibold">
            <Checkbox
              checked={isPublished}
              onCheckedChange={(v) => setIsPublished(Boolean(v))}
            />
            Published (visible on /portfolio)
          </label>
          <label className="inline-flex items-center gap-2 text-small font-semibold">
            <Checkbox
              checked={isFeatured}
              onCheckedChange={(v) => setIsFeatured(Boolean(v))}
            />
            Featured on Home
          </label>
        </div>
        <p className="text-xs text-ink-500">
          A project appears on the public Portfolio only when both{" "}
          <strong>Client gave written permission</strong> and <strong>Published</strong> are
          checked. Check <strong>Featured on Home</strong> to show it in the Home hero &amp;
          featured section.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-200 pt-4">
        <Button type="submit" variant="primary" size="md" disabled={saving}>
          {saving ? "Saving..." : isEdit ? "Save changes" : "Create project"}
        </Button>

        {isEdit ? (
          <ConfirmDialog
            title="Delete project?"
            description="This will remove the project and any uploaded Cloudinary video."
            triggerLabel="Delete project"
            onConfirm={handleDelete}
          />
        ) : null}
      </div>
    </form>
  );
}