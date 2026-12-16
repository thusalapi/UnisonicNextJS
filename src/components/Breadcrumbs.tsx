import React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** "light" for use on a dark background */
  tone?: "default" | "light";
  /**
   * Phones only: show a single back link to the page one level up (e.g. "‹ Office")
   * instead of the full trail, which wraps badly with long product names.
   */
  backOnMobile?: boolean;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, tone = "default", backOnMobile = false }) => {
  const light = tone === "light";
  const parent = backOnMobile ? items[items.length - 2] : undefined;
  return (
    <>
    {parent?.href && (
      <nav aria-label="Breadcrumb" className="sm:hidden text-sm">
        <Link
          href={parent.href}
          className={`inline-flex items-center gap-1 whitespace-nowrap ${
            light ? "text-white/80 hover:text-white" : "text-stone hover:text-brand"
          } transition-colors`}
        >
          <ChevronLeft size={16} aria-hidden="true" className="flex-shrink-0" />
          {parent.label}
        </Link>
      </nav>
    )}
    <nav
      aria-label="Breadcrumb"
      className={`${parent?.href ? "hidden sm:flex" : "flex"} items-center gap-1.5 text-sm`}
    >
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
    </>
  );
};

export default Breadcrumbs;
