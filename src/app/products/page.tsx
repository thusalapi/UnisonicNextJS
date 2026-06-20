import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

import livingImg1 from "@/assets/images/living/live1.png";
import bedroomImg1 from "@/assets/images/custom/wardobes2.png";
import officeImg1 from "@/assets/images/office/1.png";
import childrenImg1 from "@/assets/images/children/children1.png";
import pantryImg1 from "@/assets/images/pantry/pantry1.png";
import stairImg1 from "@/assets/images/stair/stair1.png";
import customImg1 from "@/assets/images/custom/wardobes1.png";

export const metadata: Metadata = generatePageMetadata({
  title: "Products",
  description:
    "Explore Unisonic's full range of premium custom furniture. Living room, office, pantry cupboards, children's furniture, staircase cabinets, and bespoke designs crafted in Sri Lanka.",
  path: "/products",
  keywords: [
    ...furnitureKeywords.general,
    ...furnitureKeywords.home,
    ...furnitureKeywords.office,
    ...furnitureKeywords.pantry,
    ...furnitureKeywords.custom,
  ],
});

const COLLECTIONS = [
  {
    name: "Living Room",
    slug: "living-room",
    description:
      "Display units, TV cabinets, ottomans, and accent pieces crafted for your living space.",
    image: livingImg1,
    count: "13 pieces",
  },
  {
    name: "Bedroom",
    slug: "bedroom",
    description:
      "Wardrobes, dressing units, and storage furniture crafted for your bedroom sanctuary.",
    image: bedroomImg1,
    count: "11 pieces",
  },
  {
    name: "Office",
    slug: "office",
    description:
      "Desks, bookshelves, and conference tables built for productivity and style.",
    image: officeImg1,
    count: "19 pieces",
  },
  {
    name: "Pantry Cupboard",
    slug: "pantry-cupboard",
    description:
      "Smart, spacious pantry storage solutions designed for modern kitchens.",
    image: pantryImg1,
    count: "4 pieces",
  },
  {
    name: "Children",
    slug: "children",
    description:
      "Safe, playful, and durable furniture designed for young learners.",
    image: childrenImg1,
    count: "2 pieces",
  },
  {
    name: "Under Staircase Cabinets",
    slug: "under-stairbase-cabinets",
    description:
      "Clever bespoke cabinetry that transforms unused staircase space.",
    image: stairImg1,
    count: "3 pieces",
  },
  {
    name: "Custom Made",
    slug: "custom-made",
    description:
      "Fully bespoke pieces — wardrobes, shoe racks, and more — built to your vision.",
    image: customImg1,
    count: "5 pieces",
  },
];

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Products" },
];

export default function ProductsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Header */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <Breadcrumbs items={breadcrumbs} />
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal mt-4">
              Our Collections
            </h1>
            <p className="text-stone mt-3 max-w-xl text-base leading-relaxed">
              Handcrafted furniture across six categories — each piece designed
              with precision and built to last.
            </p>
            <div className="mt-6">
              <Link
                href="/products/all"
                className="inline-flex items-center px-6 py-3 bg-brand text-white text-sm font-medium rounded-full hover:bg-brand-light transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        </div>

        {/* Collections Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLLECTIONS.map(({ name, slug, description, image, count }) => (
              <Link
                key={slug}
                href={`/products/${slug}`}
                className="group relative bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-60 bg-cream-100 overflow-hidden">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h2 className="font-serif text-xl font-semibold text-charcoal group-hover:text-brand transition-colors">
                      {name}
                    </h2>
                    <span className="text-xs text-stone bg-cream-200 px-2.5 py-1 rounded-full flex-shrink-0 ml-2">
                      {count}
                    </span>
                  </div>
                  <p className="text-sm text-stone leading-relaxed">
                    {description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-brand text-sm font-medium">
                    Explore collection
                    <span className="transition-transform group-hover:translate-x-1 duration-200">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Custom Made Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-brand rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-2">
                Have something specific in mind?
              </h2>
              <p className="text-brand-100 max-w-md">
                Our craftsmen can build any furniture piece to your exact
                measurements, materials, and design preferences.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 px-8 py-3.5 bg-white text-brand font-semibold rounded-full hover:bg-cream-100 transition-colors whitespace-nowrap"
            >
              Start a Custom Order
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
