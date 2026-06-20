"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import img1 from "../assets/images/img3.png";
import img2 from "../assets/images/img2.png";
import img3 from "../assets/images/img20.png";
import bedroomImg from "../assets/images/custom/wardobes2.png";

const categories = [
  {
    image: img3,
    title: "Home & Living",
    description:
      "Elevate your living space with stylish wardrobes, display units, and TV cabinets.",
    href: "/products/living-room",
  },
  {
    image: bedroomImg,
    title: "Bedroom",
    description:
      "Sliding wardrobes, dressing tables, frame mirrors, and bedside cabinets for your sanctuary.",
    href: "/products/bedroom",
  },
  {
    image: img2,
    title: "Office Furniture",
    description:
      "Create an inspiring, productive workspace with ergonomic desks and storage solutions.",
    href: "/products/office",
  },
  {
    image: img1,
    title: "Pantry Cupboards",
    description:
      "Organise your kitchen in style with custom-designed pantries built for your space.",
    href: "/products/pantry-cupboard",
  },
];

const FurnitureCategory = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
            What We Make
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-4">
            Our Furniture Categories
          </h2>
          <p className="text-stone max-w-xl mx-auto">
            From the living room to the office — every piece crafted with
            purpose, precision, and pride.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group bg-cream rounded-2xl overflow-hidden border border-cream-300 hover:border-brand/30 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden bg-cream-200">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-charcoal mb-2 group-hover:text-brand transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-stone leading-relaxed mb-4">
                  {cat.description}
                </p>
                <div className="flex items-center gap-1 text-brand text-sm font-medium">
                  Explore
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1 duration-200"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-brand text-brand font-semibold rounded-full hover:bg-brand hover:text-white transition-colors text-sm"
          >
            View All Collections
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FurnitureCategory;
