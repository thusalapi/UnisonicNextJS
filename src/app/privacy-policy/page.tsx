import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LANDLINE_DISPLAY, PHONE_DISPLAY } from "@/lib/contact";
import { generatePageMetadata } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Privacy & Cookie Policy",
  description:
    "How Unisonic Interior Solutions collects, uses, and protects your personal data, the cookies we use, and your privacy rights.",
  path: "/privacy-policy",
  keywords: ["privacy policy", "cookie policy", "data protection"],
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Privacy & Cookie Policy" },
];

// Update this whenever the policy changes.
const LAST_UPDATED = "11 December 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Header */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-5 max-w-2xl">
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                Legal
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight">
                Privacy &amp; Cookie Policy
              </h1>
              <p className="text-stone mt-4 text-sm leading-relaxed">
                Last updated: {LAST_UPDATED}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose-policy space-y-10 text-sm text-stone leading-relaxed">
            <section>
              <p>
                This policy explains how Unisonic Interior Solutions (Pvt) Ltd
                (&ldquo;Unisonic&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;)
                collects, uses, and protects your personal information when you
                visit{" "}
                <span className="font-semibold text-charcoal">unisonic.lk</span>{" "}
                and how we use cookies and similar technologies. We are committed
                to handling your data in line with Sri Lanka&rsquo;s Personal
                Data Protection Act No. 9 of 2022 and, where applicable, the EU
                and UK General Data Protection Regulation (GDPR).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                1. Information we collect
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="font-semibold text-charcoal">
                    Information you give us.
                  </span>{" "}
                  When you submit our contact or enquiry form we collect your
                  name, email address, phone number, your area of interest, and
                  any message you choose to send.
                </li>
                <li>
                  <span className="font-semibold text-charcoal">
                    Information collected automatically.
                  </span>{" "}
                  If you consent to analytics and advertising cookies, we collect
                  usage data such as the pages you view, approximate location,
                  device and browser type, and how you interact with the site
                  (for example, tapping our WhatsApp or call buttons).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                2. How we use your information
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>To respond to your enquiries and provide quotes.</li>
                <li>To provide, maintain, and improve our website and services.</li>
                <li>
                  To understand how visitors use our site (only with your
                  consent), so we can improve it.
                </li>
                <li>
                  To measure how well our Facebook and Instagram ads work and to
                  show our ads to people who have visited our site (only with
                  your consent).
                </li>
              </ul>
              <p className="mt-3">
                Our lawful bases for processing are your{" "}
                <span className="font-semibold text-charcoal">consent</span> (for
                analytics cookies and marketing communications) and our{" "}
                <span className="font-semibold text-charcoal">
                  legitimate interests
                </span>{" "}
                in responding to your enquiries and operating our business.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                3. Cookies and similar technologies
              </h2>
              <p>
                Cookies are small files stored on your device. We use the
                following categories:
              </p>
              <div className="mt-4 space-y-4">
                <div className="bg-white rounded-2xl border border-cream-300 p-5">
                  <h3 className="font-semibold text-charcoal mb-1">
                    Strictly necessary
                  </h3>
                  <p>
                    Required for the site to function and to remember your cookie
                    preference. These are always active and do not require
                    consent.
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-cream-300 p-5">
                  <h3 className="font-semibold text-charcoal mb-1">
                    Analytics and advertising (optional)
                  </h3>
                  <p>
                    We use{" "}
                    <span className="font-semibold text-charcoal">
                      Google Analytics for Firebase
                    </span>{" "}
                    to understand site usage. These cookies are only set{" "}
                    <span className="font-semibold text-charcoal">
                      after you accept
                    </span>{" "}
                    via our cookie banner. If you decline, no analytics cookies
                    are placed and no analytics data is sent.
                  </p>
                  <p className="mt-2">
                    With the same consent, we use the{" "}
                    <span className="font-semibold text-charcoal">
                      Meta Pixel
                    </span>{" "}
                    (from Meta, the company behind Facebook and Instagram) to
                    measure our ads and to show our ads to people who have
                    visited our site. If you decline, the Meta Pixel is not
                    loaded.
                  </p>
                  <p className="mt-2">
                    We also use{" "}
                    <span className="font-semibold text-charcoal">
                      Vercel Analytics
                    </span>
                    , which measures aggregate traffic without using cookies or
                    collecting personally identifiable information.
                  </p>
                </div>
              </div>
              <p className="mt-4">
                You can change or withdraw your choice at any time by clearing
                your browser&rsquo;s site data for unisonic.lk, which will cause
                the cookie banner to appear again on your next visit. You can
                also block or delete cookies through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                4. Sharing your information
              </h2>
              <p>
                We do not sell your personal data. We share it only with service
                providers who help us operate the site (such as our hosting
                provider, Vercel, Google&rsquo;s analytics services, and Meta, if
                you accept advertising cookies) and
                only as needed to provide their services. These providers may
                process data outside Sri Lanka; where they do, appropriate
                safeguards apply.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                5. Data retention
              </h2>
              <p>
                We keep enquiry information only as long as needed to respond to
                you and for our legitimate business records. Analytics data is
                retained according to our analytics providers&rsquo; standard
                retention periods.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                6. Your rights
              </h2>
              <p>
                Subject to applicable law, you have the right to access, correct,
                or delete your personal data, to withdraw consent, and to object
                to or restrict certain processing. To exercise any of these
                rights, contact us using the details below.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                7. Contact us
              </h2>
              <p>
                If you have any questions about this policy or your personal
                data, contact us at:
              </p>
              <ul className="mt-3 space-y-1">
                <li>
                  Email:{" "}
                  <a
                    href="mailto:unisonic.enquiries@gmail.com"
                    className="text-brand font-semibold hover:text-gold transition-colors"
                  >
                    unisonic.enquiries@gmail.com
                  </a>
                </li>
                <li>Phone: {PHONE_DISPLAY} (call & WhatsApp) · {LANDLINE_DISPLAY} (office)</li>
                <li>Address: 173A, Siddamulla, Piliyandala, Sri Lanka</li>
              </ul>
            </section>

            <section>
              <p>
                We may update this policy from time to time. Material changes
                will be reflected by updating the &ldquo;Last updated&rdquo; date
                above. See also our{" "}
                <Link
                  href="/contact"
                  className="text-brand font-semibold hover:text-gold transition-colors"
                >
                  contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
