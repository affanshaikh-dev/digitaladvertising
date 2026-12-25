export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://globaladver.com";

export const SITE_NAME = "Global Advertising";

export const DEFAULT_OG_IMAGE = "/images/hero-showcase.jpg";

export const CONTACT_INFO = {
  phone: "+91 8291823626",
  email: "globaladv2017@gmail.com",
  streetAddress:
    "Shop No. 13, Ground Floor, Shafi Estate, Near Munjal Nagar Complex, GM Highway Signal, Chembur (W)",
  city: "Mumbai",
  postalCode: "400089",
  country: "IN",
  sameAs: [
    "https://www.instagram.com/globaladvertising",
    "https://www.facebook.com/globaladvertising",
    "https://www.linkedin.com/company/globaladvertising",
  ],
};

export function formatSlugTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
