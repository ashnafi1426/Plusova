"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cloudinaryImageLoader } from "@/lib/cloudinary-loader";
import type { UploadFolder } from "@/lib/constants";

interface MediaUploaderProps {
  id: string;
  label: string;
  folder: UploadFolder;
  resourceType: "image" | "video";
  value: string;
  onChange: (url: string, publicId?: string) => void;
}

type SignResponseData =
  | {
      mode: "local";
      folder: string;
      resourceType: "image" | "video";
    }
  | {
      mode: "cloudinary";
      signature: string;
      timestamp: number;
      cloudName: string;
      apiKey: string;
      folder: string;
      resourceType: "image" | "video";
    };

export function MediaUploader({
  id,
  label,
  folder,
  resourceType,
  value,
  onChange,
}: MediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const signRes = await fetch("/api/upload/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder, resourceType }),
      });

      const signJson = (await signRes.json()) as {
        success: boolean;
        data?: SignResponseData;
        error?: { message: string };
      };

      if (!signRes.ok || !signJson.success || !signJson.data) {
        throw new Error(signJson.error?.message ?? "Failed to initialize upload");
      }

      if (signJson.data.mode === "local") {
        const localData = new FormData();
        localData.append("file", file);
        localData.append("folder", folder);
        localData.append("resourceType", resourceType);

        const localRes = await fetch("/api/upload/local", {
          method: "POST",
          body: localData,
        });
        const localJson = (await localRes.json()) as {
          success: boolean;
          data?: { url: string; publicId: string };
          error?: { message: string };
        };

        if (!localRes.ok || !localJson.success || !localJson.data) {
          throw new Error(localJson.error?.message ?? "Local upload failed");
        }

        onChange(localJson.data.url, localJson.data.publicId);
        return;
      }

      const { signature, timestamp, cloudName, apiKey, folder: targetFolder } =
        signJson.data;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", apiKey);
      formData.append("timestamp", String(timestamp));
      formData.append("signature", signature);
      formData.append("folder", targetFolder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
        { method: "POST", body: formData }
      );

      if (!uploadRes.ok) {
        throw new Error("Cloudinary upload failed.");
      }

      const uploaded = (await uploadRes.json()) as {
        secure_url: string;
        public_id: string;
      };
      onChange(uploaded.secure_url, uploaded.public_id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or https://res.cloudinary.com/..."
        />
        <label className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-pill border border-ink-200 bg-white px-5 text-small font-semibold text-ink-900 hover:border-ink-900">
          <Upload className="h-4 w-4" aria-hidden="true" />
          {uploading ? "Uploading..." : `Upload ${resourceType}`}
          <input
            type="file"
            accept={
              resourceType === "video"
                ? "video/mp4,video/webm,video/quicktime,.m4v"
                : "image/jpeg,image/png,image/webp,image/gif"
            }
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {value && resourceType === "image" ? (
        <div className="relative h-28 w-44 overflow-hidden rounded-card border border-ink-200 bg-ink-50">
          <Image
            loader={cloudinaryImageLoader}
            src={value}
            alt={label}
            fill
            sizes="176px"
            className="object-cover"
          />
        </div>
      ) : null}

      {value && resourceType === "video" ? (
        <div className="relative aspect-[9/16] w-28 overflow-hidden rounded-card border border-ink-200 bg-black">
          <video
            src={value}
            controls
            playsInline
            muted
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      {error ? <p className="text-small text-danger">{error}</p> : null}
    </div>
  );
}
