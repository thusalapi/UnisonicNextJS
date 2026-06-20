"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { blogPosts } from "@/constants/blogData";
import BlogCard from "@/components/BlogCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Search, X } from "lucide-react";

const ITEMS_PER_PAGE = 6;
const CATEGORIES = ["All", "Design", "Tips", "Trends"];

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Blog" },
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const isFiltered = searchQuery !== "" || activeCategory !== "All";
  const featuredPost = !isFiltered ? blogPosts[0] : null;
  const postsForGrid = isFiltered ? filteredPosts : filteredPosts.slice(1);
  const totalPages = Math.ceil(postsForGrid.length / ITEMS_PER_PAGE);
  const gridPosts = postsForGrid.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Header */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
                  Insights & Ideas
                </h1>
                <p className="text-stone mt-2 max-w-lg text-sm leading-relaxed">
                  Design tips, furniture guides, and inspiration from the
                  Unisonic team.
                </p>
              </div>
              {/* Search */}
              <div className="relative w-full sm:w-72 flex-shrink-0">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearch}
                  placeholder="Search articles…"
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-full border border-cream-300 bg-cream focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand text-charcoal placeholder:text-stone/60"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone hover:text-charcoal"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Category Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-brand text-white"
                      : "bg-cream-200 text-stone hover:bg-cream-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
              {isFiltered && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-1.5 rounded-full text-sm text-stone flex items-center gap-1.5 hover:text-charcoal"
                >
                  <X size={12} />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Featured Post */}
          {featuredPost && (
            <div className="mb-12">
              <Link href={`/blogs/${featuredPost.id}`}>
                <BlogCard post={featuredPost} featured />
              </Link>
            </div>
          )}

          {/* Section Divider */}
          {featuredPost && gridPosts.length > 0 && (
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-grow h-px bg-cream-300" />
              <span className="text-xs text-stone uppercase tracking-widest font-semibold flex-shrink-0">
                All Articles
              </span>
              <div className="flex-grow h-px bg-cream-300" />
            </div>
          )}

          {/* Blog Grid */}
          {gridPosts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridPosts.map((post) => (
                <Link href={`/blogs/${post.id}`} key={post.id} className="flex">
                  <BlogCard post={post} />
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-serif text-2xl text-charcoal mb-2">
                No articles found
              </p>
              <p className="text-stone text-sm mb-6">
                Try a different search or browse all categories.
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-brand text-white rounded-full text-sm font-medium hover:bg-brand-light transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                      currentPage === page
                        ? "bg-brand text-white"
                        : "bg-white border border-cream-300 text-stone hover:border-brand hover:text-brand"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* CTA Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-brand rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-2">
                Ready to transform your space?
              </h2>
              <p className="text-brand-100 text-sm max-w-md">
                Speak with our design team and get a custom quote for your
                project.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 px-8 py-3.5 bg-white text-brand font-semibold rounded-full hover:bg-cream-100 transition-colors whitespace-nowrap text-sm"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
