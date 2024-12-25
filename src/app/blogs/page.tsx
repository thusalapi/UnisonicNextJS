"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { blogPosts } from "@/constants/blogData";
import BlogCard from "@/components/BlogCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaSearch } from "react-icons/fa";
import Image from "next/image";

const ITEMS_PER_PAGE = 6;

const FurnitureBlogPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter and search logic
  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  // Pagination logic
  const totalPages = Math.ceil((filteredPosts.length - 1) / ITEMS_PER_PAGE);
  const paginatedPosts = filteredPosts
    .slice(1) // Exclude featured post
    .slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1); // Reset to first page on category change
  };
  return (
    <div className="min-h-screen bg-gray-200 text-black">
      <Navbar textColor="text-black" />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-gray-800 mb-8 text-center mt-44">
            Our Blog
          </h1>
          <p className="text-xl text-center max-w-2xl mx-auto">
            Discover the latest trends, tips, and inspiration for your furniture
            journey
          </p>
        </div>
      </div>

      <div className="w-3/4 mx-auto px-4">
        {/* Search and Filter */}
        <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search articles..."
              className="w-full px-4 py-2 pl-10 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          <div className="flex gap-4">
            {["All", "Design", "Tips", "Trends"].map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`px-4 py-2 rounded-full ${
                  activeCategory === category
                    ? "bg-green-600 text-white"
                    : "bg-white hover:bg-green-50"
                } transition-colors`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        {searchQuery === "" && activeCategory === "All" && blogPosts[0] && (
          <div className="mb-12">
            <Link href={`/blogs/${blogPosts[0].id}`}>
              <div className="group relative rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="aspect-w-16 aspect-h-9 relative">
                  <Image
                    src={blogPosts[0].imageUrl}
                    alt={blogPosts[0].title}
                    width={1200}
                    height={400}
                    priority
                    className="object-cover w-full h-[400px]"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <span className="bg-green-600 px-4 py-1 rounded-full text-sm mb-4 inline-block">
                      Featured
                    </span>
                    <h2 className="text-3xl font-bold mb-2">
                      {blogPosts[0].title}
                    </h2>
                    <p className="text-gray-200">{blogPosts[0].excerpt}</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        <div className="relative flex py-8 items-center mb-12">
          <div className="flex-grow border-t border-black"></div>
          <span className="flex-shrink mx-4 text-black text-4xl font-semibold">
            Blogs
          </span>
          <div className="flex-grow border-t border-black"></div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedPosts.map((post) => (
            <Link href={`/blogs/${post.id}`} key={post.id}>
              <BlogCard post={post} />
            </Link>
          ))}
        </div>

        {paginatedPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No blog posts found matching your criteria.
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-16 flex justify-center gap-2 mb-12">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-full ${
                currentPage === page
                  ? "bg-green-600 text-white"
                  : "bg-white hover:bg-green-50"
              } transition-colors flex items-center justify-center`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FurnitureBlogPage;
