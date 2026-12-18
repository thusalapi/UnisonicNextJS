"use client";

import React, { Fragment, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X, Menu, ChevronDown, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import { trackButtonClick } from "@/utils/analytics";
import logo from "../../public/logo.png";
import { navLinks } from "../constants";
import { searchProducts } from "../utils/productUtils";
import { usePromotion } from "@/hooks/usePromotion";
import { COMBO_HREF } from "@/lib/combos";
import { PROMOTION } from "@/lib/promotion";
import { Product } from "../types";
import PriceTag from "./PriceTag";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const promoActive = usePromotion(); // Seasonal Offers menu link only while the offer runs
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setSearchQuery("");
        setIsMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen || isSearchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen, isSearchOpen]);

  const searchResults =
    searchQuery.length >= 2 ? searchProducts(searchQuery).slice(0, 8) : [];

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const handleResultClick = (product: Product) => {
    closeSearch();
    router.push(`/products/${product.category}/${product.id}`);
  };


  const formatCategory = (slug: string) =>
    slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const popularSearches = [
    "Wardrobe",
    "Office Desk",
    "TV Unit",
    "Pantry Cupboard",
    "Study Desk",
  ];

  return (
    <>
      {/* Main Navbar */}
      <header
        className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-nav" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 xl:gap-7 h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src={logo}
                alt="Unisonic Furniture"
                width={140}
                height={40}
                className={`${promoActive ? "h-8 sm:h-10" : "h-10"} w-auto object-contain`}
                priority
                data-site-logo=""
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex flex-1 justify-center items-center gap-5 xl:gap-6">
              {navLinks.map((item) => (
                <Fragment key={item.label}>
                <div className="relative group">
                  {item.dropdown ? (
                    <>
                      <button className="flex items-center gap-1 text-sm font-medium text-charcoal-700 hover:text-brand transition-colors duration-200 tracking-wide">
                        {item.label}
                        <ChevronDown
                          size={14}
                          className="mt-0.5 transition-transform duration-200 group-hover:rotate-180"
                        />
                      </button>
                      {/* Hover Dropdown */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
                        <div className="bg-white rounded-xl shadow-dropdown border border-cream-300 w-56 py-2 animate-slide-down">
                          <Link
                            href={item.href}
                            className="block px-4 py-2.5 text-sm font-semibold text-brand hover:bg-cream-100 transition-colors"
                          >
                            View All Collections
                          </Link>
                          {item.href === "/products" && promoActive && (
                            <Link
                              href={COMBO_HREF}
                              className="mx-2 my-0.5 flex items-center gap-2 rounded-lg bg-[#FFF6E0] px-2 py-2.5 text-sm font-bold text-[#7A5A12] hover:bg-[#FDEFC8] transition-colors"
                            >
                              🎁 Combo deals
                              <span className="rounded-full bg-[#B3261E] px-1.5 py-0.5 text-[10px] font-bold text-white">NEW</span>
                            </Link>
                          )}
                          <div className="h-px bg-cream-300 mx-4 my-1.5" />
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="block px-4 py-2.5 text-sm text-charcoal-600 hover:text-brand hover:bg-cream-100 transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-charcoal-700 hover:text-brand transition-colors duration-200 tracking-wide"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
                {item.href === "/products" && promoActive && (
                  <Link
                    href={PROMOTION.shopHref}
                    className="-mx-1 whitespace-nowrap rounded-full bg-[#FDECEA] px-3.5 py-1.5 text-sm font-bold text-[#B3261E] hover:bg-[#FAD9D5] transition-colors"
                  >
                    🎄 {PROMOTION.name}
                  </Link>
                )}
                </Fragment>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2 lg:gap-3">
              {/* Phones and tablets: offers one tap away (desktop has the pill in the menu) */}
              {promoActive && (
                <Link
                  href={PROMOTION.shopHref}
                  className="lg:hidden max-[349px]:hidden whitespace-nowrap rounded-full bg-[#B3261E] px-2.5 py-1.5 text-xs font-bold text-white shadow-[0_2px_8px_rgba(179,38,30,0.35)] hover:bg-[#9E1F19] transition-colors"
                >
                  🎄 Offers
                </Link>
              )}
              <button
                onClick={() => {
                  setIsSearchOpen(true);
                  setIsMobileOpen(false);
                }}
                aria-label="Search products"
                className="p-1.5 sm:p-2 rounded-full text-charcoal-600 hover:text-brand hover:bg-cream-200 transition-colors"
              >
                <Search size={20} />
              </button>

              {/* Call: icon on mobile, number on desktop */}
              <a
                href={PHONE_TEL}
                onClick={() => trackButtonClick("navbar_call", window.location.href)}
                aria-label={`Call Unisonic on ${PHONE_DISPLAY}`}
                className="xl:hidden p-1.5 sm:p-2 rounded-full text-brand hover:bg-cream-200 transition-colors"
              >
                <Phone size={20} aria-hidden="true" />
              </a>
              <a
                href={PHONE_TEL}
                onClick={() => trackButtonClick("navbar_call", window.location.href)}
                className="hidden xl:inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 border border-brand text-brand text-sm font-medium rounded-full hover:bg-brand hover:text-white transition-colors duration-200"
              >
                <Phone size={16} aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>

              <Link
                href="/contact"
                className="hidden xl:inline-flex items-center whitespace-nowrap px-5 py-2.5 bg-brand text-white text-sm font-medium rounded-full hover:bg-brand-light transition-colors duration-200"
              >
                Get a Quote
              </Link>

              <button
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-1.5 sm:p-2 rounded-full text-charcoal-600 hover:text-brand hover:bg-cream-200 transition-colors"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[60] bg-charcoal-900/60 backdrop-blur-sm animate-fade-in"
          onClick={closeSearch}
        >
          <div
            className="bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
              <div className="flex items-center gap-4">
                <Search size={22} className="text-stone flex-shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search furniture — wardrobes, desks, TV units..."
                  className="flex-1 text-lg text-charcoal outline-none placeholder:text-stone/50 bg-transparent"
                />
                <button
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-2 rounded-full text-stone hover:text-charcoal hover:bg-cream-200 transition-colors flex-shrink-0"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Results / Suggestions */}
            <div className="border-t border-cream-300 max-h-[65vh] overflow-y-auto">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
                {searchQuery.length >= 2 ? (
                  searchResults.length > 0 ? (
                    <>
                      <p className="text-xs text-stone uppercase tracking-widest font-medium mb-4">
                        {searchResults.length} result
                        {searchResults.length !== 1 ? "s" : ""} for &ldquo;
                        {searchQuery}&rdquo;
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {searchResults.map((product) => (
                          <button
                            key={product.id}
                            onClick={() => handleResultClick(product)}
                            className="flex items-center gap-4 p-3 rounded-xl hover:bg-cream-100 transition-colors text-left group w-full"
                          >
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-cream-200 flex-shrink-0">
                              <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-contain p-1"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs text-brand uppercase tracking-wider font-medium mb-0.5">
                                {formatCategory(product.category)}
                              </div>
                              <div className="text-sm font-semibold text-charcoal truncate group-hover:text-brand transition-colors">
                                {product.name}
                              </div>
                              {product.code && (
                                <div className="text-[11px] text-stone font-mono truncate">
                                  {product.code}
                                </div>
                              )}
                              {/* Same price display as the product cards: sale price during a promotion */}
                              <div className="text-sm mt-0.5">
                                <PriceTag price={product.price} salePrice={product.salePrice} />
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-charcoal-600 font-medium">
                        No products found for &ldquo;{searchQuery}&rdquo;
                      </p>
                      <p className="text-sm text-stone mt-1">
                        Try different keywords or{" "}
                        <Link
                          href="/contact"
                          onClick={closeSearch}
                          className="text-brand underline"
                        >
                          contact us
                        </Link>{" "}
                        for custom orders
                      </p>
                    </div>
                  )
                ) : (
                  <>
                    <p className="text-xs text-stone uppercase tracking-widest font-medium mb-3">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {popularSearches.map((term) => (
                        <button
                          key={term}
                          onClick={() => setSearchQuery(term)}
                          className="px-4 py-2 bg-cream-200 text-charcoal-600 text-sm rounded-full hover:bg-cream-300 hover:text-brand transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-stone uppercase tracking-widest font-medium mb-3">
                      Browse Categories
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {navLinks
                        .find((l) => l.dropdown)
                        ?.dropdown?.map((cat) => (
                          <Link
                            key={cat.href}
                            href={cat.href}
                            onClick={closeSearch}
                            className="px-4 py-2.5 bg-cream-100 text-charcoal-700 text-sm rounded-lg hover:bg-brand hover:text-white transition-colors font-medium text-center"
                          >
                            {cat.label}
                          </Link>
                        ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-charcoal-900/60 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 z-[70] w-80 max-w-[90vw] bg-white shadow-2xl animate-slide-in-right flex flex-col">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-cream-300">
              <Link href="/" onClick={() => setIsMobileOpen(false)}>
                <Image
                  src={logo}
                  alt="Unisonic"
                  width={120}
                  height={35}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <button
                onClick={() => setIsMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full text-charcoal-500 hover:bg-cream-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Nav */}
            <nav className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-0.5">
                {navLinks.map((item) => (
                  <Fragment key={item.label}>
                  <li>
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() =>
                            setMobileProductsOpen(!mobileProductsOpen)
                          }
                          className="flex items-center justify-between w-full py-3 px-2 text-charcoal-800 font-medium hover:text-brand transition-colors rounded-lg hover:bg-cream-100"
                        >
                          {item.label}
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              mobileProductsOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {mobileProductsOpen && (
                          <ul className="ml-3 mt-1 mb-2 pl-4 border-l-2 border-cream-300 space-y-0.5">
                            <li>
                              <Link
                                href={item.href}
                                onClick={() => setIsMobileOpen(false)}
                                className="block py-2 px-2 text-sm font-semibold text-brand hover:bg-cream-100 rounded-lg transition-colors"
                              >
                                View All Collections
                              </Link>
                            </li>
                            {item.dropdown.map((sub) => (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setIsMobileOpen(false)}
                                  className="block py-2 px-2 text-sm text-charcoal-600 hover:text-brand hover:bg-cream-100 rounded-lg transition-colors"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="block py-3 px-2 text-charcoal-800 font-medium hover:text-brand hover:bg-cream-100 rounded-lg transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                  {item.href === "/products" && promoActive && (
                    <li>
                      <Link
                        href={PROMOTION.shopHref}
                        onClick={() => setIsMobileOpen(false)}
                        className="block py-3 px-2 font-bold text-[#B3261E] hover:bg-[#FDECEA] rounded-lg transition-colors"
                      >
                        🎄 {PROMOTION.name}
                      </Link>
                    </li>
                  )}
                  {item.href === "/products" && promoActive && (
                    <li>
                      <Link
                        href={COMBO_HREF}
                        onClick={() => setIsMobileOpen(false)}
                        className="flex items-center gap-2 py-3 px-2 font-bold text-[#7A5A12] hover:bg-[#FFF6E0] rounded-lg transition-colors"
                      >
                        🎁 Combo deals
                        <span className="rounded-full bg-[#B3261E] px-1.5 py-0.5 text-[10px] font-bold text-white">NEW</span>
                      </Link>
                    </li>
                  )}
                  </Fragment>
                ))}
              </ul>
            </nav>

            {/* Drawer Footer */}
            <div className="px-6 py-5 border-t border-cream-300">
              <Link
                href="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="block text-center w-full bg-brand text-white py-3 rounded-full font-medium hover:bg-brand-light transition-colors"
              >
                Get a Quote
              </Link>
              <div className="mt-4 text-xs text-stone text-center">
                {PHONE_DISPLAY} · unisonic.enquiries@gmail.com
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
