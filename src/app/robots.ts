import { MetadataRoute } from "next";

const BASE_URL = process.env.NEXTAUTH_URL ?? "https://alexandru-roventa.ro";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/experience/admin", "/skills/add-skill"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
