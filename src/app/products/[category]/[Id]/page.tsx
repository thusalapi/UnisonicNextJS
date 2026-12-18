"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Phone, Mail, Truck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getProductById, getProductsByCategory, productLabel } from "@/utils/productUtils";
import {
  ENQUIRY_EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  READY_IN,
  SITE_URL,
  buildWhatsAppMessageUrl,
} from "@/lib/contact";
import { trackButtonClick } from "@/utils/analytics";
import { trackMetaPixel } from "@/lib/metaPixel";
import PriceTag from "@/components/PriceTag";
import ComboSuggestion from "@/components/ComboSuggestion";
import MobileContactBar from "@/components/MobileContactBar";
import { usePromotion } from "@/hooks/usePromotion";
import { PROMOTION, salePriceOf } from "@/lib/promotion";

const formatPrice = (price: number | string) =>
  `Rs. ${Number(price).toLocaleString("en-US")}`;

const formatCategory = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Splits a size like `16" x 18" x 27"` into labelled parts: width × depth × height.
 * Two numbers on a round piece are diameter × height. Anything else is shown as written.
 */
function sizeParts(description: string, name: string): { label: string; value: string }[] | null {
  const parts = description.trim().split(/\s*[x×]\s*/i).filter(Boolean);
  if (parts.length === 3) {
    return ["Width", "Depth", "Height"].map((label, i) => ({ label, value: parts[i] }));
  }
  if (parts.length === 2 && /round/i.test(name)) {
    return ["Diameter", "Height"].map((label, i) => ({ label, value: parts[i] }));
  }
  return null;
}

export default function ProductPage({
  params,
}: {
  params: { category: string; id?: string; Id?: string };
}) {
  const productId = params.id || params.Id;
  const product = productId ? getProductById(productId) : null;
  const [imageLoaded, setImageLoaded] = useState(false);
  const promoActive = usePromotion();

  // Meta Pixel "ViewContent" once per product (does nothing without consent or a Pixel ID)
  useEffect(() => {
    if (!product) return;
    const price = Number(product.price);
    trackMetaPixel("ViewContent", {
      content_ids: [product.code || product.id],
      content_name: productLabel(product),
      content_category: product.category,
      content_type: "product",
      ...(price > 0 ? { value: price, currency: "LKR" } : {}),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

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
    product.price
      ? promoActive
        ? `${PROMOTION.priceLabel} price ${formatPrice(salePriceOf(product))}, was ${formatPrice(product.price)}`
        : formatPrice(product.price)
      : null,
    product.description?.trim() || null,
  ]
    .filter(Boolean)
    .join(", ");
  const whatsappUrl = buildWhatsAppMessageUrl(
    `Hi Unisonic, I'm interested in ${productLabel(product)} (${productSummary}). Is it available? ${productUrl}`
  );
  const emailUrl =
    `mailto:${ENQUIRY_EMAIL}` +
    `?subject=${encodeURIComponent(`Enquiry: ${productLabel(product)}`)}` +
    `&body=${encodeURIComponent(
      `Hi Unisonic,\n\nI'm interested in ${productLabel(product)} (${productSummary}).\n${productUrl}\n\n`
    )}`;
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
            <Breadcrumbs items={breadcrumbs} backOnMobile />
          </div>
        </div>

        {/* Product Detail */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-2xl border border-cream-300 shadow-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image Panel */}
              <div className="relative bg-[#E3EADF] min-h-[400px] lg:min-h-[560px] flex items-center justify-center overflow-hidden">
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-r from-cream-200 via-cream-100 to-cream-200 animate-shimmer bg-[length:400%_100%]" />
                )}
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={`object-contain transition-all duration-500 hover:scale-105 ${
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
                <h1 className={`font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight ${product.code ? "mb-2" : "mb-4"}`}>
                  {product.name}
                </h1>
                {product.code && (
                  <p className="text-[13px] text-stone mb-4">
                    Code <span className="font-semibold text-charcoal">{product.code}</span>
                  </p>
                )}

                {/* Price, with the sale's conditions in the same line */}
                <div className="mb-6">
                  <PriceTag price={product.price} salePrice={product.salePrice} size="page" showTerms />
                </div>

                {/* Dimensions (labelled width, depth and height), or a written description */}
                {product.description?.trim() &&
                  (() => {
                    const text = product.description.trim();
                    const parts = sizeParts(text, product.name);
                    const isSize = parts !== null || /^[\d\s".xX×]+$/.test(text);
                    return (
                      <div className="mb-7">
                        <div className="text-xs text-stone uppercase tracking-widest font-medium mb-2">
                          {isSize ? "Dimensions" : "About this piece"}
                        </div>
                        {parts ? (
                          <dl className={`grid gap-2.5 ${parts.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                            {parts.map((p) => (
                              <div key={p.label} className="bg-cream-100 rounded-lg px-3.5 py-2.5">
                                <dt className="text-[11px] text-stone uppercase tracking-wider">{p.label}</dt>
                                <dd className="text-lg font-semibold text-charcoal">{p.value}</dd>
                              </div>
                            ))}
                          </dl>
                        ) : isSize ? (
                          <div className="text-base text-charcoal bg-cream-100 px-4 py-3 rounded-lg">{text}</div>
                        ) : (
                          <p className="text-[15px] text-charcoal-600 leading-relaxed">{text}</p>
                        )}
                      </div>
                    );
                  })()}

                {/* How soon it's ready */}
                <div className="mb-3 inline-flex self-start items-center gap-2 rounded-full bg-[#E7F6EC] text-[#14532D] px-3.5 py-1.5 text-sm font-semibold">
                  <Truck size={16} aria-hidden="true" />
                  {READY_IN}
                </div>

                {/* CTAs */}
                <div className="space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("whatsapp")}
                    className="flex items-center justify-center gap-2 w-full bg-[#15803D] text-white py-3.5 rounded-xl font-semibold hover:bg-[#166534] transition-colors"
                  >
                    <FaWhatsapp size={20} aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={PHONE_TEL}
                      onClick={() => track("call")}
                      className="flex items-center justify-center gap-2 border border-brand text-brand py-3 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors"
                    >
                      <Phone size={16} aria-hidden="true" />
                      Call<span className="hidden sm:inline"> {PHONE_DISPLAY}</span>
                    </a>
                    <a
                      href={emailUrl}
                      onClick={() => track("email")}
                      className="flex items-center justify-center gap-2 border border-brand text-brand py-3 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors"
                    >
                      <Mail size={16} aria-hidden="true" />
                      Email<span className="hidden sm:inline"> Us</span>
                    </a>
                  </div>
                  {/* Part of a combo deal: offer the partner piece, after the main buttons */}
                  <ComboSuggestion productId={product.id} />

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
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
      <MobileContactBar price={product.price} salePrice={product.salePrice} whatsappUrl={whatsappUrl} />
    </div>
  );
}
