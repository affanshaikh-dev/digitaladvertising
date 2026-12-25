import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_INFO, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME}. Learn how we collect, use, and protect contact and quote inquiry data.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[900px] mx-auto space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-brand-blue block mb-2">
            Legal
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-brand-navy tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 mt-3">Last updated: December 2026</p>
        </div>

        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p>
            {SITE_NAME} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects your
            privacy and is committed to protecting the personal and business information you share
            with us through our website.
          </p>
          <h2 className="text-2xl font-bold text-brand-navy pt-2">1. Information We Collect</h2>
          <p>
            When you submit a contact inquiry or request a quote, we collect the details you provide
            such as your name, company name, email address, phone number, and project
            specifications.
          </p>
          <h2 className="text-2xl font-bold text-brand-navy pt-2">2. How We Use Information</h2>
          <p>
            We use your information solely to respond to printing and branding inquiries, prepare
            custom estimates, coordinate production and installation, and improve our services. We
            do not sell or rent your data to third parties.
          </p>
          <h2 className="text-2xl font-bold text-brand-navy pt-2">3. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or wish to update or delete your
            submitted inquiry data, contact us at{" "}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-brand-blue hover:underline">
              {CONTACT_INFO.email}
            </a>{" "}
            or{" "}
            <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`} className="text-brand-blue hover:underline">
              {CONTACT_INFO.phone}
            </a>
            .
          </p>
        </div>

        <div className="pt-4">
          <Link href="/contact" className="text-brand-blue font-semibold hover:underline">
            &larr; Contact Global Advertising
          </Link>
        </div>
      </div>
    </section>
  );
}
