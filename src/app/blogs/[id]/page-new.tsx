import React from "react";
import Link from "next/link";
import { blogPosts } from "@/constants/blogData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import StructuredData from "@/components/StructuredData";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  params: { id: string };
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = blogPosts.find((post) => post.id === Number(params.id));

  if (!post) {
    return {
      title: "Blog Post Not Found | Unisonic Furniture",
      description: "The requested blog post could not be found.",
    };
  }

  return {
    title: `${post.title} | Unisonic Furniture Blog`,
    description: post.excerpt,
    keywords: [
      "furniture design",
      "sustainable furniture",
      "custom furniture",
      "Sri Lanka furniture",
      "interior design",
      post.category.toLowerCase(),
    ],
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: `https://unisonic.lk${post.imageUrl}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`https://unisonic.lk${post.imageUrl}`],
    },
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id.toString(),
  }));
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ params }) => {
  const post = blogPosts.find((post) => post.id === Number(params.id));

  if (!post) {
    notFound();
  }

  const structuredData = {
    headline: post.title,
    description: post.excerpt,
    image: `https://unisonic.lk${post.imageUrl}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://unisonic.lk/blogs/${post.id}`,
    },
  };

  return (
    <>
      <StructuredData type="article" data={structuredData} />
      <div className="min-h-screen bg-gray-200 text-black">
        <Navbar textColor="text-black" />
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="mb-8 mt-32">
              <ol className="flex space-x-2 text-sm text-gray-600">
                <li>
                  <Link href="/" className="hover:text-green-600">
                    Home
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="/blogs" className="hover:text-green-600">
                    Blog
                  </Link>
                </li>
                <li>/</li>
                <li className="text-gray-800">{post.title}</li>
              </ol>
            </nav>

            {/* Article Header */}
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 leading-tight">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  {post.category}
                </span>
                <span>By {post.author}</span>
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </header>

            {/* Featured Image */}
            <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
              <Image
                src={post.imageUrl}
                alt={post.title}
                width={1200}
                height={600}
                className="w-full h-96 object-cover"
                priority
              />
            </div>

            {/* Article Content */}
            <article className="prose prose-lg max-w-none">
              <div className="text-gray-700 leading-relaxed">
                {post.content.split("\\n\\n").map((paragraph, index) => (
                  <p key={index} className="mb-6">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            {/* Author Bio */}
            <div className="mt-12 p-6 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{post.author}</h3>
                  <p className="text-gray-600">
                    Furniture design expert at Unisonic with years of experience
                    in sustainable and custom furniture solutions.
                  </p>
                </div>
              </div>
            </div>

            {/* Back to Blog */}
            <div className="mt-12 text-center">
              <Link
                href="/blogs"
                className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                ← Back to Blog
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default BlogPostPage;
