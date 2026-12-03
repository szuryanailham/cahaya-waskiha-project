import type { MetadataRoute } from "next";
import { absoluteSiteUrl } from "./seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Google-Extended",
          "OAI-SearchBot",
          "Claude-SearchBot",
          "Claude-User",
        ],
        allow: "/",
      },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: absoluteSiteUrl("/sitemap.xml"),
  };
}
