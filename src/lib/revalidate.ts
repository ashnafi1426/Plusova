import { revalidatePath, revalidateTag } from "next/cache";

/**
 * Refresh the public site after an admin save. Services, projects and settings show
 * up on many pages (footer, Home, contact form, case studies, sitemap), so refresh
 * every page rather than keeping a list that can miss one.
 */
export function revalidatePublicSite(tag?: "projects" | "services" | "settings"): void {
  if (tag) revalidateTag(tag);
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}
