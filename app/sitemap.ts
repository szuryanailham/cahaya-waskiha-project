import type { MetadataRoute } from "next";
import { getPosts } from "./blog/posts";
import { absoluteSiteUrl } from "./seo";

const publicPages = ["/", "/rental-mobil-jogja", "/paket-wisata-jogja", "/blog", "/kontak"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const paths = [...publicPages, ...posts.map(({ slug }) => `/blog/${slug}`)];

  return paths.map((path) => ({ url: absoluteSiteUrl(path) }));
}
