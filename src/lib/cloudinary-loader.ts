import type { ImageLoaderProps } from "next/image";

export function cloudinaryImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  if (src.startsWith("data:")) {
    return src;
  }

  if (src.startsWith("/")) {
    // Local files go through the Next.js optimizer (resized WebP); SVGs need no resizing.
    if (src.endsWith(".svg")) return src;
    return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "demo";
  const q = quality ?? "auto";

  if (src.startsWith("https://res.cloudinary.com/")) {
    return src.replace(
      "/image/upload/",
      `/image/upload/f_auto,q_${q},w_${width},c_limit/`
    );
  }

  if (src.startsWith("http://") || src.startsWith("https://")) {
    const sep = src.includes("?") ? "&" : "?";
    return `${src}${sep}w=${width}`;
  }

  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_${q},w_${width},c_limit/${src}`;
}
