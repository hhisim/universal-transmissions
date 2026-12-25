import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/codex/archive?*from=", "/codex/archive?q=", "/oracle?"] },
    sitemap: "https://www.universal-transmissions.net/sitemap.xml",
  };
}
