import React from "react";
import Image from "next/image";
import { BlogPost } from "@/constants/blogData";
import { Clock, User } from "lucide-react";

const BlogCard: React.FC<{ post: BlogPost; featured?: boolean }> = ({
  post,
  featured = false,
}) => {
  if (featured) {
    return (
      <div className="group relative bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col md:flex-row">
        <div className="relative md:w-1/2 h-64 md:h-auto overflow-hidden flex-shrink-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal-900/10" />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand bg-brand/10 px-3 py-1 rounded-full">
              Featured
            </span>
            <span className="text-xs text-stone uppercase tracking-wide bg-cream-200 px-3 py-1 rounded-full">
              {post.category}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mb-3 leading-snug group-hover:text-brand transition-colors">
            {post.title}
          </h2>
          <p className="text-stone text-sm leading-relaxed mb-6 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-5 text-xs text-stone">
            <span className="flex items-center gap-1.5">
              <User size={13} />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {post.readTime}
            </span>
            <span>{post.date}</span>
          </div>
          <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            Read article
            <span className="transition-transform group-hover:translate-x-1 duration-200">
              →
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      <div className="relative h-52 overflow-hidden flex-shrink-0">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand bg-white px-3 py-1 rounded-full shadow-sm">
            {post.category}
          </span>
        </div>
      </div>
      <div className="flex flex-col flex-grow p-6">
        <h2 className="font-serif text-lg font-semibold text-charcoal mb-2 leading-snug group-hover:text-brand transition-colors line-clamp-2">
          {post.title}
        </h2>
        <p className="text-stone text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-stone border-t border-cream-200 pt-4 mt-auto">
          <span className="flex items-center gap-1.5">
            <Clock size={12} />
            {post.readTime}
          </span>
          <span>{post.date}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
