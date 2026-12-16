import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** "light" for use on a dark background */
  tone?: "default" | "light";
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, tone = "default" }) => {
  const light = tone === "light";
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <ChevronRight size={14} className={`${light ? "text-white/60" : "text-stone"} flex-shrink-0`} />
          )}
          {item.href && index < items.length - 1 ? (
            <Link
              href={item.href}
              className={light ? "text-white/80 hover:text-white transition-colors" : "text-stone hover:text-brand transition-colors"}
            >
              {item.label}
            </Link>
          ) : (
            <span className={light ? "text-white font-medium" : "text-charcoal-700 font-medium"}>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
