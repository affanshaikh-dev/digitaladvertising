import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_INFO, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing printing, fabrication, signage, and branding services provided by ${SITE_NAME}.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[900px] mx-auto space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-brand-blue block mb-2">
            Legal
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-brand-navy tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-gray-500 mt-3">Last updated: December 2026</p>
        </div>

        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p>
            By accessing this website or engaging {SITE_NAME} for digital printing, signage, or
            branding services, you agree to the following terms and conditions.
          </p>
          <h2 className="text-2xl font-bold text-brand-navy pt-2">1. Quotes &amp; Artwork Approval</h2>
          <p>
            All project estimates are based on the dimensions, substrates, and quantities specified
            in your inquiry. Production begins only after final artwork proofing and written order
            confirmation.
          </p>
          <h2 className="text-2xl font-bold text-brand-navy pt-2">2. Turnaround &amp; Installation</h2>
          <p>
            Estimated delivery timelines depend on material availability, finishing requirements, and
            site readiness for outdoor or retail installations.
          </p>
          <h2 className="text-2xl font-bold text-brand-navy pt-2">3. Contact</h2>
          <p>
            For questions regarding orders, billing, or these terms, reach us at{" "}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-brand-blue hover:underline">
              {CONTACT_INFO.email}
            </a>{" "}
            or visit us at {CONTACT_INFO.streetAddress}, {CONTACT_INFO.city} - 89.
          </p>
        </div>

        <div className="pt-4">
          <Link href="/get-a-quote" className="text-brand-blue font-semibold hover:underline">
            Request a Quote &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
