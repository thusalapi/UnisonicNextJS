export const seoConfig = {
  siteName: "Unisonic Furniture",
  siteUrl: "https://unisonic.lk",
  defaultTitle: "Unisonic",
  defaultDescription:
    "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship in office, home, and custom furniture design since 1995.",
  defaultImage: "/images/unisonic.png",
  social: {
    facebook: "https://www.facebook.com/unisonicsolutions",
    linkedin: "https://www.linkedin.com/company/unisonic-interior-solution-pvt-limited",
  },
};

export const generatePageMetadata = ({
  title,
  description,
  path = "",
  image = seoConfig.defaultImage,
  type = "website",
  keywords = [],
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  keywords?: string[];
}) => {
  const fullTitle = title || seoConfig.defaultTitle;

  const fullDescription = description || seoConfig.defaultDescription;
  const fullUrl = `${seoConfig.siteUrl}${path}`;
  const fullImage = image.startsWith("http")
    ? image
    : `${seoConfig.siteUrl}${image}`;

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: keywords.join(", "),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large" as const,
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url: fullUrl,
      type,
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      siteName: seoConfig.siteName,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [fullImage],
    },
    alternates: {
      canonical: fullUrl,
    },
  };
};

export const furnitureKeywords = {
  general: [
    "custom furniture Sri Lanka",
    "bespoke furniture design",
    "premium furniture manufacturer",
    "sustainable furniture",
    "eco-friendly furniture",
    "aluminum furniture",
    "furniture design Sri Lanka",
  ],
  office: [
    "office furniture Sri Lanka",
    "modern office design",
    "ergonomic office furniture",
    "commercial furniture",
    "office interior design",
    "workplace furniture solutions",
  ],
  home: [
    "home furniture Sri Lanka",
    "living room furniture",
    "custom home furniture",
    "residential furniture",
    "modern home design",
    "interior design solutions",
  ],
  pantry: [
    "pantry cupboards",
    "kitchen storage solutions",
    "custom pantry design",
    "modular kitchen furniture",
    "kitchen organization",
    "pantry cabinet design",
  ],
  custom: [
    "custom made furniture",
    "bespoke design solutions",
    "tailored furniture",
    "made to measure furniture",
    "personalized furniture design",
    "unique furniture pieces",
  ],
};

// Category-specific SEO data
export const categoryMetadata = {
  "living-room": {
    title: "Living Room Furniture",
    description:
      "TV units, display cabinets, bookshelves, chests and storage for your living room, made in Unisonic's Piliyandala workshop since 1995 and built to fit your space.",
    keywords: [
      ...furnitureKeywords.home,
      "living room sofas",
      "coffee tables",
      "TV units",
      "entertainment centers",
      "living room storage",
    ],
  },
  office: {
    title: "Office Furniture",
    description:
      "Office desks, workstations, conference and meeting tables, cupboards, bookshelves and reception counters, made in Unisonic's Piliyandala workshop since 1995.",
    keywords: [
      ...furnitureKeywords.office,
      "office desks",
      "ergonomic chairs",
      "office storage",
      "workstations",
      "reception furniture",
    ],
  },
  "pantry-cupboard": {
    title: "Pantry Cupboards in Sri Lanka | Custom Designs",
    description:
      "Custom pantry cupboards made in Sri Lanka at our Piliyandala workshop since 1995. Modern and woodgrain designs, delivery and installation in the Colombo District, other areas on request. Free quote.",
    keywords: [
      ...furnitureKeywords.pantry,
      "kitchen cupboards",
      "pantry storage",
      "kitchen cabinets",
      "modular pantry",
      "kitchen organization",
    ],
  },
  children: {
    title: "Children's Furniture",
    description:
      "Study desks with shelves and storage for children, made in Unisonic's Piliyandala workshop and built to fit their room.",
    keywords: [
      ...furnitureKeywords.general,
      "children furniture",
      "kids bedroom sets",
      "child safe furniture",
      "kids desks",
      "children storage",
    ],
  },
  "under-staircase-cabinets": {
    title: "Under Staircase Cabinets",
    description:
      "Transform unused space under stairs into functional storage. Custom-designed under staircase cabinets and storage solutions.",
    keywords: [
      ...furnitureKeywords.custom,
      "under stair storage",
      "staircase cabinets",
      "space saving furniture",
      "hidden storage",
      "custom storage solutions",
    ],
  },
  "custom-made": {
    title: "Custom Made Furniture",
    description:
      "Completely custom furniture designed and crafted to your exact specifications. Unique pieces that perfectly fit your space and style.",
    keywords: [
      ...furnitureKeywords.custom,
      "bespoke furniture",
      "made to order",
      "custom design",
      "unique furniture",
      "personalized furniture",
    ],
  },
  bedroom: {
    title: "Bedroom Furniture",
    description:
      "Wardrobes, sliding and walk-in wardrobes, dressing tables and display cabinets, built to your measurements in Unisonic's Piliyandala workshop since 1995.",
    keywords: [
      ...furnitureKeywords.home,
      "bedroom furniture Sri Lanka",
      "custom wardrobes",
      "built-in wardrobes",
      "bedroom storage",
      "dressing tables",
      "bedroom sets",
    ],
  },
};

// Generate blog post metadata
export const generateBlogMetadata = (post: {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  tags?: string[];
}) => {
  return generatePageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${post.id}`,
    type: "article",
    keywords: [
      ...furnitureKeywords.general,
      "furniture blog",
      "interior design tips",
      post.category.toLowerCase(),
      ...(post.tags || []),
    ],
  });
};

// Generate category page metadata
export const generateCategoryMetadata = (category: string) => {
  const categoryData =
    categoryMetadata[category as keyof typeof categoryMetadata];

  if (!categoryData) {
    return generatePageMetadata({
      title: `${category
        .replace("-", " ")
        .replace(/\b\w/g, (l) => l.toUpperCase())} Furniture Collection`,
      description: `Explore our ${category.replace(
        "-",
        " "
      )} furniture collection. Custom designs and premium quality furniture.`,
      path: `/products/${category}`,
      keywords: [
        ...furnitureKeywords.general,
        category.replace("-", " "),
        "furniture collection",
      ],
    });
  }

  return generatePageMetadata({
    title: categoryData.title,
    description: categoryData.description,
    path: `/products/${category}`,
    keywords: categoryData.keywords,
  });
};
