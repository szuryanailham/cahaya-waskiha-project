import { budgetArticle } from "./budget-liburan-ke-jogja/article";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const blogDirectory = path.join(process.cwd(), "content", "blog");
const dateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });

export function formatPostDate(date: string) {
  return dateFormatter.format(new Date(date));
}

export async function getPosts() {
  "use cache";

  // Only published Markdown files in this directory appear in the blog.
  const files = await readdir(blogDirectory);
  const posts = await Promise.all(
    files.filter((file) => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(file)).map(async (file) => {
      const { data, content } = matter(await readFile(path.join(blogDirectory, file), "utf8"));
      const { title, description, date, cover, coverAlt } = data;

      if (
        typeof title !== "string" || typeof description !== "string" ||
        typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        Number.isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date ||
        typeof cover !== "string" || !cover.startsWith("/") || cover.startsWith("//") ||
        typeof coverAlt !== "string"
      ) {
        throw new Error(`Metadata artikel tidak valid: ${file}`);
      }

      return { slug: file.slice(0, -3), title, description, date, cover, coverAlt, content };
    }),
  );

  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

// Register new TSX pages here for the blog index, related articles and sitemap.
// getPosts stays limited to legacy Markdown to avoid duplicate static routes.
export async function getAllPosts() {
  const articles = [budgetArticle, ...await getPosts()];
  return articles.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
