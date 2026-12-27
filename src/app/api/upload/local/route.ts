import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import type { NextRequest } from "next/server";
import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { ALLOWED_UPLOAD_FOLDERS, type UploadFolder } from "@/lib/constants";

// SVG is left out on purpose: it can carry scripts that would run on this domain.
const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const ALLOWED_VIDEO_TYPES: Record<string, string> = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
  "video/x-m4v": "m4v",
};

const ALLOWED_IMAGE_EXTS = new Set(["jpg", "jpeg", "png", "webp", "gif"]);
const ALLOWED_VIDEO_EXTS = new Set(["mp4", "webm", "mov", "m4v"]);

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 250 * 1024 * 1024; // 250 MB for high-quality video

export async function POST(req: NextRequest) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch (err) {
    console.error("Upload formData parse error:", err);
    return fail("Could not read uploaded file. Please try again.", 400);
  }

  const file = formData.get("file");
  const folderRaw = formData.get("folder");
  const resourceTypeRaw = formData.get("resourceType");

  if (!(file instanceof File)) {
    return fail("File is required", 400);
  }

  const folder = typeof folderRaw === "string" ? (folderRaw as UploadFolder) : null;
  if (!folder || !ALLOWED_UPLOAD_FOLDERS.includes(folder)) {
    return fail("Invalid upload folder", 400);
  }

  const resourceType = resourceTypeRaw === "video" ? "video" : "image";
  const allowedMap = resourceType === "video" ? ALLOWED_VIDEO_TYPES : ALLOWED_IMAGE_TYPES;
  const allowedExts = resourceType === "video" ? ALLOWED_VIDEO_EXTS : ALLOWED_IMAGE_EXTS;
  const maxBytes = resourceType === "video" ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;

  const fileExtFromName = path.extname(file.name).toLowerCase().replace(".", "");
  const ext =
    allowedMap[file.type] ?? (allowedExts.has(fileExtFromName) ? fileExtFromName : undefined);

  if (!ext) {
    return fail(
      `Unsupported ${resourceType} format (${file.type || fileExtFromName || "unknown"})`,
      400
    );
  }

  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    return fail(`File too large. Maximum size is ${maxMb} MB.`, 400);
  }

  const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
  await fs.mkdir(uploadDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  const filePath = path.join(uploadDir, safeName);
  await fs.writeFile(filePath, buffer);

  const url = `/uploads/${folder}/${safeName}`;
  const publicId = `local:${folder}/${safeName}`;

  return ok({ url, publicId }, 201);
}
