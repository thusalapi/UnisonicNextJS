import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LANDLINE_DISPLAY, LANDLINE_TEL, OPENING_HOURS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import aboutus from "@/assets/images/aboutus.png";
import img20 from "@/assets/images/img20.png";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";
import {
  Ruler,
  Leaf,
  Clock,
  Users,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "About",
  description:
    "Learn about Unisonic's 30+ year journey in furniture design and manufacturing. Founded in 1995, we've been creating innovative, high-quality custom furniture in Sri Lanka with expert craftsmanship.",
  path: "/about",
  keywords: [
    ...furnitureKeywords.general,
    "furniture company history",
    "Sri Lankan furniture manufacturer",
    "furniture craftsmanship",
    "furniture design expertise",
    "established furniture company",
    "furniture innovation",
    "quality furniture maker",
  ],
});

const values = [
  {
    icon: Ruler,
    title: "Precision Craftsmanship",
    description:
      "Every dimension is taken from your actual space. Every edge is finished to specification. There is no shortcut in a well-made piece of furniture — and we haven't taken one in 30 years.",
  },
  {
    icon: Leaf,
    title: "Sustainable Materials",
    description:
      "We build with eco boards and powder-coated aluminium and steel frames — materials chosen for long life and low maintenance. Furniture that lasts longer is better for the planet you live in.",
  },
  {
    icon: Clock,
    title: "Built to Last",
    description:
      "We don't design furniture for next season. We design it for the next decade. Every piece is built to hold its quality through years of daily use, not just look good on delivery day.",
  },
  {
    icon: Users,
    title: "Client-Centred Design",
    description:
      "Our range is a starting point, not a limit. Every project begins with your space, your life, and your vision. The design follows your brief — not the other way around.",
  },
];

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About" },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* ── Page Header ── */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-5">
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                Our Story
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-charcoal leading-tight max-w-2xl">
                Crafting premium furniture since 1995
              </h1>
              <p className="text-stone mt-4 text-base leading-relaxed max-w-lg">
                Three decades of custom furniture design, manufacturing, and
                installation — all from our workshop in Piliyandala, Sri Lanka.
              </p>
            </div>
          </div>
        </div>

        {/* ── Story Section ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <Image
                  src={aboutus}
                  alt="Unisonic showroom and workshop"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Year badge */}
                <div className="absolute bottom-6 left-6 bg-white rounded-xl px-5 py-4 shadow-card">
                  <div className="font-serif text-3xl font-semibold text-brand leading-none">
                    1995
                  </div>
                  <div className="text-xs text-stone mt-1">
                    Year we were founded
                  </div>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-gold/10 -z-10" />
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-xl bg-brand/5 -z-10" />
            </div>

            {/* Story Text */}
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-6 leading-tight">
                A workshop that became a
                <span className="text-brand"> standard</span>
              </h2>

              <div className="space-y-4 text-stone text-sm leading-relaxed mb-8">
                <p>
                  Unisonic began in 1995 in Piliyandala with a single guiding
                  principle: furniture should be built for the person who will
                  use it, not adapted from something that already exists. That
                  meant taking measurements from real rooms, understanding how
                  people actually live, and refusing to cut corners in materials
                  or construction.
                </p>
                <p>
                  Over three decades, the scale has grown. The craft hasn&apos;t
                  changed. We&apos;ve expanded from a local joinery into one of
                  Sri Lanka&apos;s most trusted custom furniture manufacturers —
                  building across seven categories, serving homes and offices from
                  Colombo to the south coast.
                </p>
                <p>
                  Every piece we build is still made in our Piliyandala
                  workshop. Every measurement is still taken from your actual
                  space. Every material is still chosen for what it will do over
                  ten years, not just what it looks like on delivery day.
                </p>
              </div>

              {/* Pull Quote */}
              <blockquote className="border-l-4 border-gold pl-6 py-1 mb-8">
                <p className="font-serif text-lg text-charcoal italic leading-snug">
                  &ldquo;We don&apos;t sell furniture. We build what your space
                  needs.&rdquo;
                </p>
              </blockquote>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white text-sm font-semibold rounded-full hover:bg-brand-light transition-colors"
              >
                Explore our collections
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Stats Strip ── */}
        <div className="bg-brand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-white text-center">
              {[
                { value: "1995", label: "Founded in Piliyandala" },
                { value: "30+", label: "Years of craftsmanship" },
                { value: "7", label: "Furniture categories" },
                { value: "100%", label: "Custom built to order" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="font-serif text-3xl sm:text-4xl font-semibold text-gold mb-1">
                    {value}
                  </div>
                  <div className="text-xs text-brand-100 uppercase tracking-wider">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Mission Statement ── */}
        <section className="bg-white border-b border-cream-300">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center">
            <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-5">
              Our Mission
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal leading-tight mb-6">
              &ldquo;To build furniture that earns its place in a home —
              piece by piece, room by room, decade after decade.&rdquo;
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-6" />
            <p className="text-stone text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              We measure success not by how many pieces we ship, but by how many
              of those pieces are still standing — still looking right, still
              working perfectly — ten years after we delivered them. That long
              view shapes every material we choose, every joint we make, and
              every conversation we have with a client at the start of a project.
            </p>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center mb-12">
            <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
              What We Stand For
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, description }, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-cream-300 shadow-card p-8 flex gap-5"
              >
                <div className="w-11 h-11 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={20} className="text-brand" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">
                    {title}
                  </h3>
                  <p className="text-stone text-sm leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Workshop & Showroom ── */}
        <section className="bg-white border-t border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text */}
              <div>
                <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                  Visit Us
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-5 leading-tight">
                  Our main showroom is
                  <br /> in Kandana — and
                  <br /> worth the visit
                </h2>
                <p className="text-stone text-sm leading-relaxed mb-8 max-w-md">
                  The best way to understand what we do is to come and see it in
                  person. Our Kandana showroom has finished pieces on display, and
                  our team is ready to talk through your project with no obligation.
                  You&apos;re also welcome to visit our office and workshop in Piliyandala, and buy there too.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-charcoal">Main showroom</div>
                      <div className="text-sm text-stone">314, Colombo Road, Kandana, Sri Lanka</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-charcoal">Office &amp; workshop</div>
                      <div className="text-sm text-stone">173A, Siddamulla, Piliyandala, Sri Lanka</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={16} className="text-gold flex-shrink-0" />
                    <span className="text-sm text-stone">
                      <a href={PHONE_TEL} className="font-semibold text-charcoal hover:text-brand transition-colors">
                        {PHONE_DISPLAY}
                      </a>{" "}
                      (call & WhatsApp) ·{" "}
                      <a href={LANDLINE_TEL} className="hover:text-charcoal transition-colors">
                        {LANDLINE_DISPLAY}
                      </a>{" "}
                      (office)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={16} className="text-gold flex-shrink-0" />
                    <a
                      href="mailto:unisonic.enquiries@gmail.com"
                      className="text-sm text-stone hover:text-charcoal transition-colors"
                    >
                      unisonic.enquiries@gmail.com
                    </a>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white text-sm font-semibold rounded-full hover:bg-brand-light transition-colors"
                >
                  Book a consultation
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden aspect-[3/2]">
                  <Image
                    src={img20}
                    alt="Unisonic furniture display"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/20 to-transparent" />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-card-hover px-6 py-4 border border-cream-300">
                  <div className="text-xs text-stone uppercase tracking-wider mb-1">
                    Open for visits
                  </div>
                  <div className="text-sm text-charcoal leading-snug space-y-1">
                    <div>
                      <span className="font-serif font-semibold">{OPENING_HOURS.kandana.label}:</span>{" "}
                      Mon–Sat 8:30am–8pm, Sun 8:30am–5pm
                    </div>
                    <div>
                      <span className="font-serif font-semibold">{OPENING_HOURS.piliyandala.label}:</span>{" "}
                      {OPENING_HOURS.piliyandala.short}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-brand rounded-2xl px-8 sm:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="text-white max-w-lg">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-3">
                Ready to work with us?
              </h2>
              <p className="text-brand-100 text-sm leading-relaxed">
                Start with a conversation. Tell us about your space, your style,
                and what you need — and we&apos;ll take it from there.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand font-semibold rounded-full hover:bg-cream-100 transition-colors text-sm whitespace-nowrap"
              >
                Get in Touch
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/30 text-white font-medium rounded-full hover:bg-white/10 transition-colors text-sm whitespace-nowrap"
              >
                Browse Collections
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
