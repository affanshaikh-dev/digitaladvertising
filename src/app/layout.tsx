import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClientLayoutWrapper } from "@/components/layout/ClientLayoutWrapper";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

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

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  telephone: "+91 8291823626",
  email: "globaladv2017@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop No. 13, Ground Floor, Shafi Estate, Near Munjal Nagar Complex, GM Highway Signal, Chembur (W)",
    addressLocality: "Mumbai",
    postalCode: "400089",
    addressCountry: "IN",
  },
  description:
    "Full-service digital printing, large-format outdoor advertising, LED signage, exhibition fabrication, and corporate branding solutions.",
  areaServed: "Mumbai, India & Global",
  serviceType: [
    "Large Format Printing",
    "Outdoor Advertising & Hoardings",
    "Retail & Shop Branding",
    "Exhibition & Event Displays",
    "UV Flatbed & Offset Printing",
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
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}
