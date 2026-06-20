import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

const formatPrice = (price: number | string) =>
  `Rs. ${Number(price).toLocaleString()}`;

const formatCategory = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link
      href={`/products/${product.category}/${product.id}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-64 bg-cream-100 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="text-xs text-brand uppercase tracking-widest font-medium mb-1.5">
          {formatCategory(product.category)}
        </div>
        <h3 className="font-serif text-lg font-semibold text-charcoal leading-snug mb-1 group-hover:text-brand transition-colors">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-xs text-stone font-mono mb-3 truncate">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between pt-3 border-t border-cream-300">
          {product.price ? (
            <span className="text-gold font-semibold text-base">
              {formatPrice(product.price)}
            </span>
          ) : (
            <span className="text-stone text-sm italic">Price on request</span>
          )}
          <span className="flex items-center gap-1 text-brand text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            View <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
