import { blogPosts } from "@/constants/blogData";
import { generateBlogMetadata } from "@/utils/seo";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const post = blogPosts.find((post) => post.id === Number(params.id));

  if (!post) {
    return {
      title: "Blog Post Not Found | Unisonic Furniture",
      description: "The requested blog post could not be found.",
    };
  }

  return generateBlogMetadata(post);
}

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
