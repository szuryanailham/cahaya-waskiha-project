import type { MetadataRoute } from "next";
import { getAllPosts } from "./blog/posts";
import { absoluteSiteUrl } from "./seo";

const publicPages = ["/", "/rental-mobil-jogja", "/paket-wisata-jogja", "/paket-wisata-jogja/1-hari", "/paket-wisata-jogja/2-hari-1-malam", "/paket-wisata-jogja/custom", "/blog", "/kontak"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const paths = [...publicPages, ...posts.map(({ slug }) => `/blog/${slug}`)];

  return paths.map((path) => ({ url: absoluteSiteUrl(path) }));
}
