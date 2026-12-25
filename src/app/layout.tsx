import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClientLayoutWrapper } from "@/components/layout/ClientLayoutWrapper";
import { WebMcpTools } from "@/components/seo/WebMcpTools";
import { CONTACT_INFO, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101820",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Printing & Physical Brand Solutions`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Premier digital printing, large-format outdoor advertising, display fabrication, and enterprise physical branding solutions tailored for high-impact visibility.",
  keywords: [
    "digital printing",
    "large format printing",
    "outdoor advertising",
    "flex printing",
    "vinyl printing",
    "eco-solvent printing",
    "UV flatbed printing",
    "shop branding",
    "exhibition standees",
    "hoarding banners",
    "corporate printing",
    "LED signage",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Printing & Physical Brand Solutions`,
    description:
      "Digital printing, large-format outdoor campaigns, exhibition fabrication, and commercial branding solutions.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Large Format Printing & Signage Showcase`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Printing & Physical Brand Solutions`,
    description:
      "Digital printing, large-format outdoor campaigns, exhibition fabrication, and commercial branding solutions.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/images/home-bg.webp`,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      telephone: CONTACT_INFO.phone,
      email: CONTACT_INFO.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACT_INFO.streetAddress,
        addressLocality: CONTACT_INFO.city,
        postalCode: CONTACT_INFO.postalCode,
        addressCountry: CONTACT_INFO.country,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT_INFO.phone,
        email: CONTACT_INFO.email,
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: CONTACT_INFO.sameAs,
      description:
        "Full-service digital printing, large-format outdoor advertising, LED signage, exhibition fabrication, and corporate branding solutions in Mumbai.",
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      telephone: CONTACT_INFO.phone,
      email: CONTACT_INFO.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACT_INFO.streetAddress,
        addressLocality: CONTACT_INFO.city,
        postalCode: CONTACT_INFO.postalCode,
        addressCountry: CONTACT_INFO.country,
      },
      sameAs: CONTACT_INFO.sameAs,
      areaServed: "Mumbai, India & Global",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: "Digital Printing & Physical Brand Solutions",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: "Mumbai, India & Global",
      serviceType: [
        "Large Format Printing",
        "Outdoor Advertising & Hoardings",
        "Retail & Shop Branding",
        "Exhibition & Event Displays",
        "UV Flatbed & Offset Printing",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white text-brand-navy flex flex-col min-h-screen"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <WebMcpTools />
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}
