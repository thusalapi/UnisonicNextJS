"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Phone, Mail, CheckCircle, MessageSquare } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getProductById, getProductsByCategory } from "@/utils/productUtils";
import {
  ENQUIRY_EMAIL,
  PHONE_TEL,
  SITE_URL,
  buildWhatsAppMessageUrl,
} from "@/lib/contact";
import { trackButtonClick } from "@/utils/analytics";

const formatPrice = (price: number | string) =>
  `Rs. ${Number(price).toLocaleString()}`;

const formatCategory = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const PRODUCT_FEATURES = [
  "Premium quality materials",
  "Precision-crafted construction",
  "Durable long-lasting finish",
  "Tailored to your specifications",
];

export default function ProductPage({
  params,
}: {
  params: { category: string; id?: string; Id?: string };
}) {
  const productId = params.id || params.Id;
  const product = productId ? getProductById(productId) : null;
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-cream">
        <Navbar />
        <main className="flex-grow flex items-center justify-center pt-20">
          <div className="text-center max-w-md px-4">
            <div className="text-6xl mb-4">🪑</div>
            <h1 className="font-serif text-2xl font-semibold text-charcoal mb-3">
              Product Not Found
            </h1>
            <p className="text-stone mb-6">
              We couldn&apos;t find the product you&apos;re looking for. It may
              have been moved or discontinued.
            </p>
            <Link
              href="/products/all"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white rounded-full font-medium hover:bg-brand-light transition-colors"
            >
              <ArrowLeft size={16} />
              Browse All Products
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  // Enquiry links pre-filled with this product's details
  const productUrl = `${SITE_URL}/products/${product.category}/${product.id}`;
  const productSummary = [
    formatCategory(product.category),
    product.price ? formatPrice(product.price) : null,
    product.description || null,
  ]
    .filter(Boolean)
    .join(", ");
  const whatsappUrl = buildWhatsAppMessageUrl(
    `Hi Unisonic, I'm interested in ${product.name} (${productSummary}). Is it available? ${productUrl}`
  );
  const emailUrl =
    `mailto:${ENQUIRY_EMAIL}` +
    `?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}` +
    `&body=${encodeURIComponent(
      `Hi Unisonic,\n\nI'm interested in ${product.name} (${productSummary}).\n${productUrl}\n\n`
    )}`;
  const contactUrl = `/contact?product=${encodeURIComponent(product.name)}&category=${encodeURIComponent(product.category)}`;
  const track = (action: string) =>
    trackButtonClick(`product_${action}`, `${product.category}/${product.id}`);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    {
      label: formatCategory(product.category),
      href: `/products/${product.category}`,
    },
    { label: product.name },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Breadcrumb Row */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </div>

        {/* Product Detail */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-2xl border border-cream-300 shadow-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image Panel */}
              <div className="relative bg-cream-100 min-h-[400px] lg:min-h-[560px] flex items-center justify-center p-8">
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-r from-cream-200 via-cream-100 to-cream-200 animate-shimmer bg-[length:400%_100%]" />
                )}
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={`object-contain p-8 transition-all duration-500 hover:scale-105 ${
                    imageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  priority
                />
              </div>

              {/* Info Panel */}
              <div className="p-8 lg:p-12 flex flex-col">
                {/* Category */}
                <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                  {formatCategory(product.category)}
                </div>

                {/* Name */}
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight mb-4">
                  {product.name}
                </h1>

                {/* Price */}
                {product.price ? (
                  <div className="text-3xl font-bold text-gold mb-6">
                    {formatPrice(product.price)}
                  </div>
                ) : (
                  <div className="text-lg text-stone italic mb-6">
                    Pricing available on request
                  </div>
                )}

                {/* Dimensions / Description */}
                {product.description && (
                  <div className="mb-6 pb-6 border-b border-cream-300">
                    <div className="text-xs text-stone uppercase tracking-widest font-medium mb-2">
                      Dimensions
                    </div>
                    <div className="font-mono text-base text-charcoal-700 bg-cream-100 px-4 py-3 rounded-lg">
                      {product.description}
                    </div>
                  </div>
                )}

                {/* Features */}
                <div className="mb-8">
                  <div className="text-xs text-stone uppercase tracking-widest font-medium mb-3">
                    Features
                  </div>
                  <ul className="space-y-2">
                    {PRODUCT_FEATURES.map((f, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <CheckCircle
                          size={16}
                          className="text-brand flex-shrink-0"
                        />
                        <span className="text-sm text-charcoal-600">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTAs */}
                <div className="space-y-3 mt-auto">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("whatsapp")}
                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3.5 rounded-xl font-semibold hover:bg-[#1EBE5A] transition-colors"
                  >
                    <FaWhatsapp size={20} aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href={PHONE_TEL}
                      onClick={() => track("call")}
                      className="flex items-center justify-center gap-2 border border-brand text-brand py-3 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors"
                    >
                      <Phone size={16} aria-hidden="true" />
                      Call Us
                    </a>
                    <Link
                      href={contactUrl}
                      onClick={() => track("message")}
                      className="flex items-center justify-center gap-2 border border-brand text-brand py-3 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors"
                    >
                      <MessageSquare size={16} aria-hidden="true" />
                      Send Message
                    </Link>
                    <a
                      href={emailUrl}
                      onClick={() => track("email")}
                      className="flex items-center justify-center gap-2 border border-brand text-brand py-3 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors"
                    >
                      <Mail size={16} aria-hidden="true" />
                      Email Us
                    </a>
                  </div>
                  <Link
                    href={`/products/${product.category}`}
                    className="flex items-center justify-center gap-2 w-full text-stone py-3 text-sm hover:text-charcoal transition-colors"
                  >
                    <ArrowLeft size={14} />
                    Back to {formatCategory(product.category)}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16">
              <div className="flex items-end justify-between mb-6">
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  More from{" "}
                  <span className="text-brand">
                    {formatCategory(product.category)}
                  </span>
                </h2>
                <Link
                  href={`/products/${product.category}`}
                  className="text-sm text-brand hover:text-brand-light underline font-medium"
                >
                  View all
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
