"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { categories } from "@/constants";
import { categoryContent } from "@/constants/categoryContent";
import { getProductsByCategory, sortProducts } from "@/utils/productUtils";
import { SortOption } from "@/types";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A – Z" },
  { value: "name-desc", label: "Name: Z – A" },
];

const formatCategory = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const CategoryPage = ({ params }: { params: { category: string } }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("default");

  const allProducts = getProductsByCategory(params.category);
  const currentCategory = categories.find((c) => c.slug === params.category);
  const categoryName =
    currentCategory?.name || formatCategory(params.category);

  const displayProducts = useMemo(() => {
    let filtered = allProducts;
    if (searchQuery.trim().length >= 2) {
      const q = searchQuery.toLowerCase();
      filtered = allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return sortProducts(filtered, sort);
  }, [allProducts, searchQuery, sort]);

  const content = categoryContent[params.category];
  const faqSchema = content && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: categoryName },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Page Header */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Breadcrumbs items={breadcrumbs} />
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-3">
              {content
                ? content.heading
                : params.category === "all"
                  ? "All Collections"
                  : `${categoryName} Collection`}
            </h1>
            {content && (
              <p className="text-charcoal-600 mt-3 max-w-3xl leading-relaxed">
                {content.intro}
              </p>
            )}
            <p className={`text-stone text-sm ${content ? "mt-2" : "mt-1"}`}>
              {displayProducts.length} piece
              {displayProducts.length !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  cat.slug === params.category
                    ? "bg-brand text-white"
                    : "bg-white text-charcoal-600 border border-cream-300 hover:border-brand hover:text-brand"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Filter / Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            {/* Search within category */}
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search within ${params.category === "all" ? "all products" : categoryName}...`}
                className="w-full pl-9 pr-9 py-2.5 bg-white border border-cream-300 rounded-xl text-sm text-charcoal placeholder:text-stone/60 outline-none focus:border-brand transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone hover:text-charcoal transition-colors"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex-shrink-0">
              <SlidersHorizontal
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone pointer-events-none"
              />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="appearance-none pl-9 pr-10 py-2.5 bg-white border border-cream-300 rounded-xl text-sm text-charcoal-700 outline-none focus:border-brand transition-colors cursor-pointer min-w-[200px]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg
                  width="12"
                  height="7"
                  viewBox="0 0 12 7"
                  fill="none"
                  className="text-stone"
                >
                  <path
                    d="M1 1L6 6L11 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Active search indicator */}
          {searchQuery.length >= 2 && (
            <div className="flex items-center gap-2 mb-5">
              <span className="text-sm text-stone">
                Showing results for &ldquo;{searchQuery}&rdquo;
              </span>
              <button
                onClick={() => setSearchQuery("")}
                className="text-xs text-brand hover:text-brand-light underline"
              >
                Clear
              </button>
            </div>
          )}

          {/* Product Grid */}
          {displayProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-serif text-xl text-charcoal mb-2">
                No products found
              </h3>
              <p className="text-stone text-sm mb-6">
                No results for &ldquo;{searchQuery}&rdquo; in{" "}
                {params.category === "all"
                  ? "all collections"
                  : `the ${categoryName} collection`}
                .
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  onClick={() => setSearchQuery("")}
                  className="px-5 py-2.5 bg-brand text-white text-sm font-medium rounded-full hover:bg-brand-light transition-colors"
                >
                  Clear Filter
                </button>
                <Link
                  href="/contact"
                  className="px-5 py-2.5 border border-brand text-brand text-sm font-medium rounded-full hover:bg-brand-50 transition-colors"
                >
                  Request Custom Item
                </Link>
              </div>
            </div>
          )}

          {/* Custom Order CTA */}
          {displayProducts.length > 0 && (
            <div className="mt-16 bg-brand rounded-2xl p-8 sm:p-12 text-center text-white">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-3">
                Don&apos;t see what you&apos;re looking for?
              </h2>
              <p className="text-brand-100 mb-6 max-w-lg mx-auto">
                Every piece we make can be customised to your exact dimensions,
                finish, and style. Tell us your vision.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-3.5 bg-white text-brand font-semibold rounded-full hover:bg-cream-100 transition-colors"
              >
                Request a Custom Order
              </Link>
            </div>
          )}

          {/* Category guide + FAQ (SEO copy) */}
          {content && (
            <section className="mt-16 grid gap-10 lg:grid-cols-2">
              <div className="space-y-8">
                {content.sections.map((section) => (
                  <div key={section.title}>
                    <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                      {section.title}
                    </h2>
                    <p className="text-charcoal-600 leading-relaxed">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                  Frequently asked questions
                </h2>
                <div className="divide-y divide-cream-300 bg-white rounded-2xl border border-cream-300">
                  {content.faqs.map((faq) => (
                    <details key={faq.question} className="group p-5">
                      <summary className="cursor-pointer list-none font-medium text-charcoal flex justify-between gap-4">
                        <h3 className="text-base">{faq.question}</h3>
                        <span className="text-brand transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm text-charcoal-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
              />
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
