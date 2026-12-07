import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request an instant, transparent quote for large format printing, shop branding, exhibition standees, or custom commercial signage.",
  alternates: {
    canonical: "/get-a-quote",
  },
};

export default function GetAQuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
