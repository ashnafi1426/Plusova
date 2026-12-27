import fs from "fs/promises";
import path from "path";
import { v2 as cloudinary } from "cloudinary";
import { env } from "@/lib/env";
import type { UploadFolder } from "@/lib/constants";

export function isCloudinaryConfigured(): boolean {
  const name = env.CLOUDINARY_CLOUD_NAME;
  const secret = env.CLOUDINARY_API_SECRET;
  if (!name || !secret) return false;
  if (name === "demo" || secret.startsWith("dev_")) return false;
  return true;
}

let configured = false;

function ensureConfigured(): void {
  if (configured) return;
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  configured = true;
}

export type CloudinaryResourceType = "image" | "video";

export interface SignedUploadPayload {
  signature: string;
  timestamp: number;
  cloudName: string;
  apiKey: string;
  folder: string;
  resourceType: CloudinaryResourceType;
}

export function signUploadParams(
  folder: UploadFolder,
  resourceType: CloudinaryResourceType
): SignedUploadPayload {
  ensureConfigured();
  const timestamp = Math.round(Date.now() / 1000);
  const fullFolder = `key-digital/${folder}`;
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder: fullFolder },
    env.CLOUDINARY_API_SECRET
  );

  return {
    signature,
    timestamp,
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
    folder: fullFolder,
    resourceType,
  };
}

export async function deleteAsset(
  publicId: string,
  resourceType: CloudinaryResourceType = "image"
): Promise<void> {
  if (!publicId) return;

  if (publicId.startsWith("local:")) {
    const relative = publicId.slice("local:".length).replace(/^\/+/, "");
    const uploadsRoot = path.resolve(process.cwd(), "public", "uploads");
    const targetPath = path.resolve(uploadsRoot, relative);
    if (!targetPath.startsWith(uploadsRoot)) return;
    await fs.unlink(targetPath).catch(() => {});
    return;
  }

  if (!isCloudinaryConfigured()) return;

  ensureConfigured();
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (error) {
    console.error(`Failed to delete Cloudinary asset ${publicId}:`, error);
  }
}

export function buildImageUrl(publicIdOrUrl: string, width = 1200): string {
  if (publicIdOrUrl.startsWith("http") || publicIdOrUrl.startsWith("/")) {
    return publicIdOrUrl;
  }
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? env.CLOUDINARY_CLOUD_NAME;
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_${width},c_limit/${publicIdOrUrl}`;
}

export function buildVideoUrl(publicIdOrUrl: string, width = 1080): string {
  if (publicIdOrUrl.startsWith("http") || publicIdOrUrl.startsWith("/")) {
    return publicIdOrUrl;
  }
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? env.CLOUDINARY_CLOUD_NAME;
  return `https://res.cloudinary.com/${cloudName}/video/upload/f_auto,q_auto,w_${width},c_limit/${publicIdOrUrl}`;
}

export function buildVideoPosterUrl(publicId: string, width = 720): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? env.CLOUDINARY_CLOUD_NAME;
  return `https://res.cloudinary.com/${cloudName}/video/upload/so_0,f_jpg,q_auto,w_${width},c_limit/${publicId}.jpg`;
}
