import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const SERVICE_SLUGS = [
  "flex-printing",
  "star-flex-printing",
  "vinyl-printing",
  "eco-solvent-printing",
  "uv-eco-printing",
  "high-resolution-digital-printing",
  "hoardings-billboards",
  "shop-branding",
  "wall-branding",
  "event-branding",
  "sign-boards",
  "flex-banners",
  "posters",
  "standees",
  "backdrops",
  "exhibition-displays",
  "kiosks",
  "promotional-tents",
  "custom-display-booths",
  "offset-printing",
  "screen-printing",
  "business-cards",
  "brochures-catalogues",
  "flyers-leaflets",
  "stickers-labels",
  "packaging-printing",
];

const INDUSTRY_SLUGS = [
  "real-estate",
  "retail",
  "events-exhibitions",
  "corporate",
  "hospitality",
  "education",
  "healthcare",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/machines`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/clients`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/testimonials`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/get-a-quote`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRY_SLUGS.map((slug) => ({
    url: `${SITE_URL}/industries/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = [1, 2, 3, 4, 5, 6].map((id) => ({
    url: `${SITE_URL}/blog/${id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...serviceRoutes, ...industryRoutes, ...blogRoutes];
}
