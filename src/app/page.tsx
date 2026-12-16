import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SeasonalOffersStrip from "@/components/SeasonalOffersStrip";
import ComboDealsSection from "@/components/ComboDealsSection";
import FurnitureCategory from "@/components/FurnitureCategory";
import ProductCard from "@/components/ProductCard";
import BlogCard from "@/components/BlogCard";
import ReviewsSection from "@/components/ReviewsSection";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Ruler,
  Leaf,
  Truck,
  Package,
  CheckCircle,
} from "lucide-react";
import { getProductsByCategory } from "@/utils/productUtils";
import { blogPosts } from "@/constants/blogData";
import aboutus from "@/assets/images/aboutus.png";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  ...generatePageMetadata({
    description:
      "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship in office, home, and custom furniture design since 1995. Based in Sri Lanka, serving the Colombo District and beyond.",
    path: "/",
    keywords: [
      ...furnitureKeywords.general,
      ...furnitureKeywords.home,
      ...furnitureKeywords.office,
      "furniture manufacturer Sri Lanka",
      "interior design",
      "sustainable furniture",
      "eco-friendly furniture",
      "aluminum furniture",
    ],
  }),
  title: {
    absolute: "Unisonic | Premium Custom Furniture in Sri Lanka since 1995",
  },
};

const trustItems = [
  { value: "30+", label: "Years of craft" },
  { value: "7", label: "Collections" },
  { value: "100%", label: "Custom built" },
  { value: "Free", label: "Delivery within 25 km" },
];

const whyItems = [
  {
    icon: Ruler,
    title: "Made to Your Exact Measure",
    description:
      "Every dimension comes from your actual room — not a standard size sheet. No awkward gaps, no compromises on space.",
  },
  {
    icon: Package,
    title: "Built In Sri Lanka",
    description:
      "Every piece is manufactured in our Piliyandala workshop, not imported and relabelled. You know exactly where it came from.",
  },
  {
    icon: Leaf,
    title: "Sustainable by Default",
    description:
      "Eco boards, high-pressure laminates, and powder-coated aluminium and steel frames. Materials chosen for longevity and a lower environmental footprint.",
  },
  {
    icon: Truck,
    title: "Full-Service Installation",
    description:
      "We deliver, assemble and position every piece ourselves. Delivery is free within about 25 km of our Kandana showroom or Piliyandala workshop, and we can arrange delivery further away on request. We don't leave until everything sits exactly right.",
  },
];

export default function Home() {
  // One representative product per major category
  const featuredProducts = [
    getProductsByCategory("bedroom")[0],
    getProductsByCategory("living-room")[0],
    getProductsByCategory("office")[0],
    getProductsByCategory("pantry-cupboard")[0],
  ].filter(Boolean);

  // Three most recent blog posts
  const latestPosts = [...blogPosts].reverse().slice(0, 3);

  return (
    <>
      <Navbar />
      <HeroSection />
      <SeasonalOffersStrip />
      <ComboDealsSection />

      {/* ── Trust Strip ── */}
      <div className="bg-white border-b border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* 2 x 2 on phones, 4 equal columns on larger screens */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 md:divide-x md:divide-cream-300">
            {trustItems.map(({ value, label }) => (
              <div key={label} className="text-center px-2">
                <div className="font-serif text-xl sm:text-2xl font-semibold text-brand leading-tight">
                  {value}
                </div>
                <div className="text-[11px] sm:text-xs text-stone uppercase tracking-wider mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Category Showcase ── */}
      <FurnitureCategory />

      {/* ── Featured Products ── */}
      <section className="bg-white border-t border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-2">
                Our Craft
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                Built across seven categories
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-brand-dark transition-colors flex-shrink-0"
            >
              View all collections <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── About Teaser ── */}
      <section className="bg-cream border-t border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative order-last lg:order-first">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <Image
                  src={aboutus}
                  alt="Unisonic workshop and showroom"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 sm:bottom-6 sm:right-6 bg-white rounded-xl px-5 py-4 shadow-card-hover border border-cream-300">
                <div className="font-serif text-3xl font-semibold text-brand leading-none">
                  1995
                </div>
                <div className="text-xs text-stone mt-1">Est. Piliyandala</div>
              </div>
              <div className="absolute -top-3 -left-3 w-20 h-20 rounded-xl bg-gold/10 -z-10" />
            </div>

            {/* Text */}
            <div>
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                About Unisonic
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-5 leading-tight">
                Three decades of building
                <br className="hidden sm:block" /> what Sri Lanka calls home
              </h2>
              <div className="space-y-4 text-stone text-sm leading-relaxed mb-6">
                <p>
                  Unisonic began in 1995 with one guiding principle: furniture
                  should be built for the person who will use it, not adapted
                  from something that already exists. That meant taking
                  measurements from real rooms, understanding how people live,
                  and refusing to cut corners in materials or construction.
                </p>
                <p>
                  Thirty years later, we&apos;re still doing exactly that —
                  from our workshop in Piliyandala, crafting across seven
                  categories for homes and offices from Colombo to the south
                  coast.
                </p>
              </div>

              {/* Mini stats */}
              <div className="flex gap-8 mb-8 pt-2">
                {[
                  { value: "1995", label: "Founded" },
                  { value: "7", label: "Categories" },
                  { value: "30+", label: "Years" },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <div className="font-serif text-2xl font-semibold text-charcoal leading-none">
                      {value}
                    </div>
                    <div className="text-xs text-stone mt-1 uppercase tracking-wide">
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white text-sm font-semibold rounded-full hover:bg-brand-light transition-colors"
              >
                Our story <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Unisonic ── */}
      <section className="bg-white border-t border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center mb-12">
            <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
              Why Unisonic
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-3">
              The standard we hold
            </h2>
            <p className="text-stone text-sm max-w-xl mx-auto leading-relaxed">
              Four principles that have shaped every piece we&apos;ve built
              since 1995.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyItems.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-cream rounded-2xl border border-cream-300 p-7 flex flex-col gap-4 hover:border-brand/30 hover:shadow-card transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-brand" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-charcoal mb-2">
                    {title}
                  </h3>
                  <p className="text-stone text-sm leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Process row */}
          <div className="mt-12 pt-10 border-t border-cream-300">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                "Consultation",
                "Design & Drawings",
                "Manufacturing",
                "Delivery & Install",
              ].map((step, i) => (
                <div key={step} className="flex flex-col items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white text-xs font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle size={12} className="text-brand flex-shrink-0" />
                    <span className="text-xs text-charcoal font-medium">
                      {step}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm text-brand font-medium hover:text-brand-dark transition-colors"
              >
                Learn how we work <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Customer Reviews ── */}
      <ReviewsSection />

      {/* ── Latest From Blog ── */}
      <section className="bg-cream border-t border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-2">
                From the Blog
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                Insights & Ideas
              </h2>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-brand-dark transition-colors flex-shrink-0"
            >
              All articles <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.id}`}
                className="flex group"
              >
                <BlogCard post={post} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-brand rounded-2xl px-8 sm:px-12 py-12 lg:py-14 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="text-white max-w-lg">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-3">
              Ready to transform your space?
            </h2>
            <p className="text-brand-100 text-sm leading-relaxed">
              Start with a free consultation at our Piliyandala showroom.
              Bring your measurements, your ideas, or just your questions —
              we&apos;ll take it from there.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand font-semibold rounded-full hover:bg-cream-100 transition-colors text-sm whitespace-nowrap"
            >
              Get a Free Quote <ArrowRight size={15} />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/30 text-white font-medium rounded-full hover:bg-white/10 transition-colors text-sm whitespace-nowrap"
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
