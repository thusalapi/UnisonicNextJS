import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts } from "@/constants/blogData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogCard from "@/components/BlogCard";
import { Clock, User, ArrowLeft, Calendar } from "lucide-react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const post = blogPosts.find((p) => p.id === Number(params.id));
  if (!post) return {};
  const seoTitle = post.seoTitle ?? post.title;
  return {
    // Absolute: the blogs layout does not pass on the site-wide "Unisonic | ..." template
    title: { absolute: `${seoTitle} | Unisonic` },
    description: post.excerpt,
    openGraph: {
      title: seoTitle,
      description: post.excerpt,
      type: "article",
      url: `https://unisonic.lk/blogs/${post.id}`,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: post.excerpt,
      images: [post.image],
    },
    alternates: {
      canonical: `https://unisonic.lk/blogs/${post.id}`,
    },
  };
}

function renderInline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-charcoal">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderContent(content: string): React.ReactNode[] {
  const blocks = content.trim().split(/\n\n+/);
  const nodes: React.ReactNode[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i].trim();

    if (!block) continue;

    if (block.startsWith("## ")) {
      nodes.push(
        <h2
          key={i}
          className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-10 mb-4"
        >
          {block.slice(3)}
        </h2>
      );
    } else if (block.startsWith("### ")) {
      nodes.push(
        <h3
          key={i}
          className="font-serif text-xl font-semibold text-charcoal mt-8 mb-3"
        >
          {block.slice(4)}
        </h3>
      );
    } else if (block.split("\n").some((l) => l.trim().startsWith("- "))) {
      const items = block
        .split("\n")
        .filter((l) => l.trim().startsWith("- "))
        .map((l) => l.trim().slice(2));
      nodes.push(
        <ul key={i} className="my-5 space-y-2.5 pl-1">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-3 text-charcoal-600">
              <span className="mt-[0.45rem] w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              <span className="leading-relaxed">{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
    } else {
      nodes.push(
        <p key={i} className="text-charcoal-600 leading-relaxed mb-5">
          {renderInline(block)}
        </p>
      );
    }
  }

  return nodes;
}

export default function BlogPostPage({
  params,
}: {
  params: { id: string };
}) {
  const post = blogPosts.find((p) => p.id === Number(params.id));
  if (!post) notFound();

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blogs" },
    {
      label:
        post.title.length > 40 ? post.title.slice(0, 40) + "…" : post.title,
    },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: "Unisonic Furniture",
      logo: { "@type": "ImageObject", url: "https://unisonic.lk/logo.png" },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://unisonic.lk/blogs/${post.id}`,
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Hero Image */}
        <div className="relative w-full h-[55vh] min-h-[300px] max-h-[480px] overflow-hidden bg-charcoal-900">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-charcoal-900/20 to-transparent" />
          <div className="absolute top-6 left-6 sm:left-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-white bg-brand px-4 py-1.5 rounded-full">
              {post.category}
            </span>
          </div>
          <div className="absolute bottom-3 right-4">
            <span className="text-[10px] text-white/50">{post.imageCredit}</span>
          </div>
        </div>

        {/* Article */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-5">
            <Breadcrumbs items={breadcrumbs} />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-stone mb-6">
            <span className="flex items-center gap-1.5">
              <User size={13} />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal leading-tight mb-8">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-stone leading-relaxed border-l-4 border-gold pl-5 mb-10 italic">
            {post.excerpt}
          </p>

          <div className="h-px bg-cream-300 mb-10" />

          <div className="text-base sm:text-[1.0625rem]">
            {renderContent(post.content)}
          </div>

          <div className="mt-14 pt-8 border-t border-cream-300 flex items-center justify-between">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-brand-dark transition-colors"
            >
              <ArrowLeft size={15} />
              Back to Blog
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-brand text-white text-sm font-semibold rounded-full hover:bg-brand-light transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        {/* More Articles */}
        {relatedPosts.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-grow h-px bg-cream-300" />
              <span className="text-xs text-stone uppercase tracking-widest font-semibold flex-shrink-0">
                More Articles
              </span>
              <div className="flex-grow h-px bg-cream-300" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((p) => (
                <Link href={`/blogs/${p.id}`} key={p.id} className="flex">
                  <BlogCard post={p} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
