import type { Metadata } from "next";
import { formatSlugTitle, SITE_NAME, SITE_URL } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = formatSlugTitle(slug);
  const description = `Tailored printing, signage, and physical branding solutions for the ${title.toLowerCase()} sector by ${SITE_NAME}.`;

  return {
    title: `${title} Advertising & Signage`,
    description,
    alternates: {
      canonical: `/industries/${slug}`,
    },
    openGraph: {
      title: `${title} Advertising & Signage | ${SITE_NAME}`,
      description,
      url: `${SITE_URL}/industries/${slug}`,
      type: "website",
    },
  };
}

export default function IndustryDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
