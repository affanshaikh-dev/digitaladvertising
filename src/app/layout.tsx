import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClientLayoutWrapper } from "@/components/layout/ClientLayoutWrapper";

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
  metadataBase: new URL("https://globaladvertising.com"),
  title: {
    default: "Global Advertising | Printing & Physical Brand Solutions",
    template: "%s | Global Advertising",
  },
  description: "Premier digital printing, large-format outdoor advertising, display fabrication, and enterprise physical branding solutions tailored for high-impact visibility.",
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
    "corporate printing"
  ],
  authors: [{ name: "Global Advertising" }],
  creator: "Global Advertising",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://globaladvertising.com",
    siteName: "Global Advertising",
    title: "Global Advertising | Printing & Physical Brand Solutions",
    description: "Digital printing, large-format outdoor campaigns, exhibition fabrication, and commercial branding solutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Advertising | Printing & Physical Brand Solutions",
    description: "Digital printing, large-format outdoor campaigns, exhibition fabrication, and commercial branding solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning className="font-sans antialiased bg-white text-brand-navy flex flex-col min-h-screen">
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
