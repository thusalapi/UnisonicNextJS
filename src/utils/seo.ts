export const seoConfig = {
  siteName: "Unisonic Furniture",
  siteUrl: "https://unisonic.lk",
  defaultTitle: "Unisonic - Premium Custom Furniture Design in Sri Lanka",
  defaultDescription:
    "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship in office, home, and custom furniture design since 1995.",
  defaultImage: "/images/unisonic.png",
  social: {
    facebook: "https://www.facebook.com/unisonicsolutions",
    instagram: "https://www.instagram.com/unisonicfurniture/",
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
  const fullTitle = title
    ? `${title} | ${seoConfig.siteName}`
    : seoConfig.defaultTitle;

  const fullDescription = description || seoConfig.defaultDescription;
  const fullUrl = `${seoConfig.siteUrl}${path}`;
  const fullImage = image.startsWith("http")
    ? image
    : `${seoConfig.siteUrl}${image}`;

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: keywords.join(", "),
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
