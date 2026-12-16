import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Phone, MessageCircle, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generatePageMetadata } from "@/utils/seo";
import { faqGroups } from "@/constants/faq";
import { PHONE_DISPLAY, PHONE_TEL, buildWhatsAppMessageUrl } from "@/lib/contact";

export const metadata: Metadata = generatePageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Unisonic's custom furniture: made-to-measure orders, free consultations and site visits, payment, free delivery within 25 km, warranty and showroom hours.",
  path: "/faq",
  keywords: ["furniture FAQ", "custom furniture Sri Lanka", "furniture delivery Colombo", "Unisonic showroom"],
});

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "FAQ" }];

// Structured data for search engines: confirmed answers only, never the pending ones.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups
    .flatMap((g) => g.items)
    .filter((q) => !q.pending)
    .map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.steps ? `${q.answer} ${q.steps.map((s, i) => `${i + 1}. ${s}`).join(" ")}` : q.answer,
      },
    })),
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="flex-grow pt-20">
        {/* Header */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-5 max-w-2xl">
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                Help
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight mb-4">
                Frequently asked questions
              </h1>
              <p className="text-stone leading-relaxed">
                Quick answers about ordering, prices and payment, delivery, warranty and visiting us.
                Can&apos;t find what you need? We&apos;re a message away.
              </p>
            </div>
            {/* Jump links */}
            <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-2">
              {faqGroups.map((g) => (
                <a
                  key={g.title}
                  href={`#${slug(g.title)}`}
                  className="px-4 py-2 rounded-full border border-cream-300 bg-cream text-sm text-charcoal hover:border-brand hover:text-brand transition-colors"
                >
                  {g.title}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Questions */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
          {faqGroups.map((group) => (
            <section key={group.title} id={slug(group.title)} className="scroll-mt-36">
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">{group.title}</h2>
              <div className="bg-white rounded-2xl border border-cream-300 divide-y divide-cream-300 overflow-hidden">
                {group.items.map((item) => (
                  <details key={item.question} className="group">
                    <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-cream/60 transition-colors">
                      <span className="font-medium text-charcoal">{item.question}</span>
                      <Plus
                        size={18}
                        className="text-brand flex-shrink-0 transition-transform duration-200 group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="px-5 sm:px-6 pb-5 -mt-1 text-sm text-stone leading-relaxed">
                      <p>{item.answer}</p>
                      {item.steps && (
                        <ol className="mt-2 list-decimal pl-5 space-y-1.5 marker:font-semibold marker:text-brand">
                          {item.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      )}
                      {item.link && !item.pending && (
                        <Link
                          href={item.link.href}
                          className="mt-3 inline-flex items-center gap-1.5 text-brand font-medium hover:text-brand-dark transition-colors"
                        >
                          {item.link.label} <ArrowRight size={14} />
                        </Link>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}

          {/* Still have questions */}
          <section className="bg-brand-dark text-cream rounded-2xl px-6 sm:px-8 py-8 sm:py-10 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
              Still have a question?
            </h2>
            <p className="text-cream/75 text-sm mb-6">
              Our team is happy to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={buildWhatsAppMessageUrl("Hi Unisonic, I have a question about your furniture.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-medium transition-colors"
              >
                <MessageCircle size={18} /> Ask on WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white hover:bg-white/10 font-medium transition-colors"
              >
                <Phone size={18} /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
