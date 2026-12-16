import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://unisonic.lk";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /_next/ holds the site's images, styles and scripts: search engines need them
        // to see the pages properly, so it stays open to all of them, as it is to Google.
        disallow: ["/private/", "/admin/", "/api/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/private/", "/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
