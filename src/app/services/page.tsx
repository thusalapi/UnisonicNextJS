import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import React from "react";
import {
  Ruler,
  Users,
  LayoutGrid,
  Hammer,
  Truck,
  CheckCircle,
  ArrowRight,
  Leaf,
  Shield,
  Clock,
} from "lucide-react";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Services",
  description:
    "Comprehensive furniture design services including custom furniture design, interior design consultation, and space planning. Transform your space with our expert team.",
  path: "/services",
  keywords: [
    ...furnitureKeywords.general,
    "furniture design services",
    "interior design consultation",
    "space planning services",
    "custom furniture design",
    "bespoke furniture services",
    "furniture consultation",
    "design services Sri Lanka",
    "interior design solutions",
  ],
});

const services = [
  {
    icon: Ruler,
    title: "Custom Furniture Design",
    description:
      "Every Unisonic piece starts with a blank page and your brief. We design furniture built around your exact space, style, and daily use — not around a catalogue.",
    points: [
      "Exact-dimension builds to fit your space perfectly",
      "Full material and finish selection from our range",
      "Design drawings provided before manufacture begins",
    ],
  },
  {
    icon: Users,
    title: "Design Consultation",
    description:
      "Not sure where to start? Our design team will sit with you — at our showroom or your home — and help translate what you're imagining into a clear, achievable brief.",
    points: [
      "Free initial consultation at our Piliyandala showroom",
      "Material samples and finish comparisons on-hand",
      "Budget guidance and phased project planning",
    ],
  },
  {
    icon: LayoutGrid,
    title: "Space Planning",
    description:
      "We analyse your floor plan and propose furniture layouts that maximise both function and flow — so you know how the finished room will feel before we build anything.",
    points: [
      "Room measurement and floor plan analysis",
      "Furniture placement and configuration advice",
      "Solutions for awkward or compact spaces",
    ],
  },
  {
    icon: Hammer,
    title: "Precision Manufacturing",
    description:
      "Our workshop in Piliyandala is where every piece is built — using eco boards, high-pressure laminates, and powder-coated aluminium and steel frames chosen for durability and appearance.",
    points: [
      "In-house manufacturing at our Piliyandala workshop",
      "Eco board and HPL construction as standard",
      "Quality inspection before every delivery",
    ],
  },
  {
    icon: Truck,
    title: "Delivery & Installation",
    description:
      "We transport and install every piece ourselves. Our team handles everything from disassembly to final positioning — and we don't leave until everything is exactly right.",
    points: [
      "Free delivery within about 25 km of our Kandana showroom or Piliyandala workshop",
      "Delivery further away arranged on request",
      "Professional assembly and positioning at your location",
      "Post-installation walkthrough and adjustments",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We begin with a conversation — your space, your lifestyle, your vision. In person at our showroom or on-site at your home.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Our team translates your brief into detailed design drawings with exact dimensions, material specifications, and finish options.",
  },
  {
    step: "03",
    title: "Manufacturing",
    description:
      "Your piece is built by hand at our Piliyandala workshop using precision-cut eco boards and powder-coated aluminium and steel frames.",
  },
  {
    step: "04",
    title: "Installation",
    description:
      "We deliver and install every piece, free within about 25 km of our Kandana showroom or Piliyandala workshop, and arrange delivery further away on request — measuring, positioning, and adjusting until every piece sits perfectly.",
  },
];

const pillars = [
  {
    icon: Leaf,
    title: "Sustainable Materials",
    description:
      "Eco boards with powder-coated aluminium and steel frames — durable, moisture-resistant and consistent in quality.",
  },
  {
    icon: Shield,
    title: "Built to Last",
    description:
      "Every joint, edge, and surface is finished to withstand daily use for a decade or more. We don't cut hidden corners.",
  },
  {
    icon: Clock,
    title: "30+ Years of Craft",
    description:
      "Since 1995, we've been refining how we design, build, and install furniture across Sri Lanka. Experience that shows.",
  },
];

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services" },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* ── Page Header ── */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-5 max-w-2xl">
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                What We Do
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight">
                Premium furniture services,
                <br className="hidden sm:block" /> from brief to installation
              </h1>
              <p className="text-stone mt-4 text-base leading-relaxed max-w-xl">
                We handle every step — consultation, design, manufacturing, and
                installation. One team, one standard of quality, from the first
                conversation to the final adjustment.
              </p>
            </div>
          </div>
        </div>

        {/* ── Services Grid ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-3">
              Our Services
            </h2>
            <p className="text-stone max-w-xl mx-auto text-sm leading-relaxed">
              Five distinct services that work together to take your project from
              idea to finished room.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl border border-cream-300 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 p-8 flex flex-col ${
                    index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-6 flex-shrink-0">
                    <Icon size={22} className="text-brand" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                    {service.title}
                  </h3>
                  <p className="text-stone text-sm leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>
                  <ul className="space-y-2.5">
                    {service.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle
                          size={14}
                          className="text-brand mt-0.5 flex-shrink-0"
                        />
                        <span className="text-xs text-charcoal-600 leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Stats Strip ── */}
        <div className="bg-brand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-white text-center">
              {[
                { value: "30+", label: "Years of craftsmanship" },
                { value: "7", label: "Furniture categories" },
                { value: "Free", label: "Delivery within 25 km" },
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

        {/* ── Our Process ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center mb-14">
            <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
              How It Works
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-3">
              Our Process
            </h2>
            <p className="text-stone max-w-lg mx-auto text-sm leading-relaxed">
              A clear, four-step journey from your first enquiry to a perfectly
              installed piece.
            </p>
          </div>

          <div className="relative">
            {/* Connector line — desktop only */}
            <div className="hidden lg:block absolute top-10 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-cream-300 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {process.map(({ step, title, description }, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  {/* Step circle */}
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-cream-300 shadow-card flex flex-col items-center justify-center mb-6 flex-shrink-0">
                    <span className="text-[10px] text-stone uppercase tracking-widest leading-none mb-0.5">
                      Step
                    </span>
                    <span className="font-serif text-2xl font-semibold text-brand leading-none">
                      {step}
                    </span>
                  </div>

                  <div className="bg-white rounded-2xl border border-cream-300 shadow-card p-6 w-full">
                    <h3 className="font-serif text-lg font-semibold text-charcoal mb-3">
                      {title}
                    </h3>
                    <p className="text-stone text-sm leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Quality Pillars ── */}
        <section className="bg-white border-t border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: text */}
              <div>
                <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                  Our Standard
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-5 leading-tight">
                  Built on three
                  <br /> non-negotiable principles
                </h2>
                <p className="text-stone text-sm leading-relaxed mb-8 max-w-md">
                  The decisions we make about materials, process, and
                  craftsmanship come from the same place — a belief that
                  furniture should last, look right, and carry a responsible
                  footprint.
                </p>
                <div className="space-y-6">
                  {pillars.map(({ icon: PillarIcon, title, description }) => (
                    <div key={title} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <PillarIcon size={18} className="text-brand" />
                      </div>
                      <div>
                        <h4 className="font-serif text-base font-semibold text-charcoal mb-1">
                          {title}
                        </h4>
                        <p className="text-stone text-sm leading-relaxed">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: material callout card */}
              <div className="relative">
                <div className="bg-cream rounded-2xl border border-cream-300 p-8 sm:p-10">
                  <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-6">
                    Our Materials
                  </div>
                  <div className="space-y-5">
                    {[
                      {
                        name: "High-Pressure Laminate (HPL)",
                        detail:
                          "Scratch-resistant, heat-resistant surface finish. Available in 50+ colours and woodgrain textures.",
                      },
                      {
                        name: "Eco Board Core",
                        detail:
                          "Made from recycled and sustainably sourced fibres. Consistent density with no warping or grain variation.",
                      },
                      {
                        name: "Powder-Coated Aluminium & Steel Frames",
                        detail:
                          "Used in sliding door systems and structural frames. Powder-coated for a durable, corrosion-resistant finish.",
                      },
                      {
                        name: "Soft-Close Hardware",
                        detail:
                          "Blum and equivalent-grade hinges and runners. Silent closure, smooth glide, built to outlast the cabinet.",
                      },
                    ].map(({ name, detail }) => (
                      <div
                        key={name}
                        className="border-b border-cream-300 pb-5 last:border-none last:pb-0"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                          <span className="text-sm font-semibold text-charcoal">
                            {name}
                          </span>
                        </div>
                        <p className="text-xs text-stone leading-relaxed pl-3.5">
                          {detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Decorative accent */}
                <div className="absolute -top-3 -right-3 w-24 h-24 rounded-2xl bg-gold/10 -z-10" />
                <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-brand/5 -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-brand rounded-2xl px-8 sm:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="text-white max-w-lg">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-3">
                Ready to start your project?
              </h2>
              <p className="text-brand-100 text-sm leading-relaxed">
                Book a free consultation at our Piliyandala showroom or reach
                out and we&apos;ll come to you. The first conversation costs nothing
                and commits you to nothing.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand font-semibold rounded-full hover:bg-cream-100 transition-colors text-sm whitespace-nowrap"
              >
                Get a Free Quote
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
