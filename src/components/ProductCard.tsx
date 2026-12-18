import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types";
import PriceTag from "./PriceTag";

interface ProductCardProps {
  product: Product;
}

const formatCategory = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link
      href={`/products/${product.category}/${product.id}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-square sm:aspect-auto sm:h-64 bg-[#E3EADF] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="p-3 sm:p-5">
        <div className="text-[10px] sm:text-xs text-brand uppercase tracking-wider sm:tracking-widest font-medium mb-1 sm:mb-1.5 truncate">
          {formatCategory(product.category)}
        </div>
        <h3 className="font-serif text-[15px] sm:text-lg font-semibold text-charcoal leading-snug mb-1.5 sm:mb-1 line-clamp-2 sm:line-clamp-none group-hover:text-brand transition-colors">
          {product.name}
        </h3>
        {(product.code || product.description) && (
          <p className="hidden sm:block text-xs text-stone font-mono mb-3 truncate">
            {[product.code, product.description].filter(Boolean).join(" \u00b7 ")}
          </p>
        )}
        <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-cream-300">
          <PriceTag price={product.price} salePrice={product.salePrice} />
          <span className="hidden sm:flex items-center gap-1 text-brand text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            View <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
