export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://globaladvertising.com";

export const SITE_NAME = "Global Advertising";

export const DEFAULT_OG_IMAGE = "/images/hero-showcase.jpg";

export function formatSlugTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
